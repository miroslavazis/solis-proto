/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * MCP server for the Solis ALM (Asset Lifecycle Management) domain.
 * Exposes work order, asset, technician, and location data as MCP tools.
 * Mounted at POST /mcp/alm in the Express app.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import { ALM_DB } from '../service/almHandlers.js';

const server = new McpServer({ name: 'solis-alm', version: '1.0.0' });

// ─── Tools ────────────────────────────────────────────────────────────────────

server.tool(
  'query_work_orders',
  'Filter and list work orders. Use to answer questions about work order status, priority, assignments, or counts.',
  {
    status: z.enum(['Open', 'Closed', 'In Progress', 'Scheduled', 'Will Not Fix']).optional(),
    priority: z.enum(['Low', 'Medium', 'High', 'Critical']).optional(),
    technician_name: z.string().optional().describe('Partial name match, e.g. "Wei" or "Daniel"'),
    asset_id: z.string().optional().describe('Exact asset ID, e.g. "AST-014"'),
  },
  async ({ status, priority, technician_name, asset_id }) => {
    let result = ALM_DB.workOrders;
    if (status)    result = result.filter((w) => w.status === status);
    if (priority)  result = result.filter((w) => w.priority === priority);
    if (asset_id)  result = result.filter((w) => w.asset_id === asset_id);
    if (technician_name) {
      const tech = ALM_DB.technicians.find((t) =>
        t.technician_name.toLowerCase().includes(technician_name.toLowerCase()),
      );
      if (!tech) {
        return { content: [{ type: 'text', text: JSON.stringify({ results: [], total: 0, _note: `No technician matching "${technician_name}" found` }) }] };
      }
      result = result.filter((w) => w.technician_id === tech.technician_id);
    }
    const slim = result.slice(0, 50).map((w) => ({
      id: w.work_order_id,
      name: w.work_order_name,
      status: w.status,
      priority: w.priority,
      asset_name: ALM_DB.assetMap[w.asset_id]?.asset_name ?? w.asset_id,
      technician_name: ALM_DB.techMap[w.technician_id]?.technician_name ?? w.technician_id,
      opened_date: w.opened_date,
    }));
    return { content: [{ type: 'text', text: JSON.stringify({ results: slim, total: result.length, _truncated: result.length > 50 }) }] };
  },
);

server.tool(
  'query_assets',
  'Filter and list assets. Use to answer questions about asset health, status, or criticality.',
  {
    status: z.enum(['Green', 'Yellow', 'Red']).optional(),
    location_id: z.enum(['LOC-001', 'LOC-002', 'LOC-003']).optional().describe('LOC-001=Taichung, LOC-002=Boulder, LOC-003=Austin'),
    criticality: z.enum(['Low', 'Medium', 'High']).optional(),
  },
  async ({ status, location_id, criticality }) => {
    let result = ALM_DB.assets;
    if (status)      result = result.filter((a) => a.status === status);
    if (location_id) result = result.filter((a) => a.location_id === location_id);
    if (criticality) result = result.filter((a) => a.criticality === criticality);
    const slim = result.slice(0, 50).map((a) => ({
      id: a.asset_id,
      name: a.asset_name,
      status: a.status,
      criticality: a.criticality,
      location_name: ALM_DB.locMap[a.location_id]?.location_name ?? a.location_id,
      line_name: ALM_DB.lineMap[a.line_id]?.line_name ?? a.line_id,
    }));
    return { content: [{ type: 'text', text: JSON.stringify({ results: slim, total: result.length, _truncated: result.length > 50 }) }] };
  },
);

server.tool(
  'query_technicians',
  'List technicians, optionally filtered by home location.',
  {
    location_id: z.enum(['LOC-001', 'LOC-002', 'LOC-003']).optional().describe('LOC-001=Taichung, LOC-002=Boulder, LOC-003=Austin'),
  },
  async ({ location_id }) => {
    let result = ALM_DB.technicians;
    if (location_id) result = result.filter((t) => t.home_location_id === location_id);
    const slim = result.map((t) => ({
      id: t.technician_id,
      name: t.technician_name,
      primary_skill: t.primary_skill,
      home_location: ALM_DB.locMap[t.home_location_id]?.location_name ?? t.home_location_id,
    }));
    return { content: [{ type: 'text', text: JSON.stringify(slim) }] };
  },
);

server.tool(
  'get_asset_work_orders',
  'Get all work orders for a specific asset by its ID.',
  {
    asset_id: z.string().describe('Exact asset ID, e.g. "AST-014"'),
  },
  async ({ asset_id }) => {
    const asset = ALM_DB.assetMap[asset_id];
    if (!asset) {
      return { content: [{ type: 'text', text: JSON.stringify({ error: `Asset "${asset_id}" not found` }) }] };
    }
    const wos = ALM_DB.workOrders
      .filter((w) => w.asset_id === asset_id)
      .map((w) => ({
        id: w.work_order_id,
        name: w.work_order_name,
        status: w.status,
        priority: w.priority,
        technician_name: ALM_DB.techMap[w.technician_id]?.technician_name ?? w.technician_id,
        opened_date: w.opened_date,
      }));
    return { content: [{ type: 'text', text: JSON.stringify({ asset_name: asset.asset_name, results: wos, total: wos.length }) }] };
  },
);

server.tool(
  'count_by_field',
  'Count records grouped by a field. Good for aggregate questions like "how many work orders are open?" or "how many red assets?"',
  {
    table: z.enum(['work_orders', 'assets']),
    field: z.string().describe('Field to group by, e.g. "status", "priority", "criticality"'),
    filter_field: z.string().optional(),
    filter_value: z.string().optional(),
  },
  async ({ table, field, filter_field, filter_value }) => {
    let rows = table === 'work_orders' ? ALM_DB.workOrders : ALM_DB.assets;
    if (filter_field && filter_value) {
      rows = rows.filter((r) => String(r[filter_field]) === String(filter_value));
    }
    const counts = {};
    for (const row of rows) {
      const val = String(row[field] ?? 'unknown');
      counts[val] = (counts[val] ?? 0) + 1;
    }
    return { content: [{ type: 'text', text: JSON.stringify({ table, field, counts, total: rows.length }) }] };
  },
);

server.tool(
  'get_locations',
  'List all manufacturing locations with their IDs, names, and regions.',
  {},
  async () => {
    const locs = ALM_DB.locations.map((l) => ({
      id: l.location_id,
      name: l.location_name,
      region: l.region,
      country: l.country,
    }));
    return { content: [{ type: 'text', text: JSON.stringify(locs) }] };
  },
);

// ─── Express handler ──────────────────────────────────────────────────────────

export async function handleMcpRequest(req, res) {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
}
