/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * ALM query service — pure functions that read ALM_DB in-memory data.
 * Used by chatService.js as Claude tool implementations.
 */

import { ALM_DB } from './almHandlers.js';
import { datasets as securityDatasets } from './datasets/data-security.js';

const riskEvents = securityDatasets.find((d) => d.id === 'guardium-risk-events').rows;
const vulnerabilities = securityDatasets.find((d) => d.id === 'guardium-vulnerabilities').rows;

// ─── Tool Implementations ─────────────────────────────────────────────────────

function query_work_orders({ status, priority, technician_name, asset_id } = {}) {
  let result = ALM_DB.workOrders;
  if (status)    result = result.filter((w) => w.status === status);
  if (priority)  result = result.filter((w) => w.priority === priority);
  if (asset_id)  result = result.filter((w) => w.asset_id === asset_id);
  if (technician_name) {
    const tech = ALM_DB.technicians.find((t) =>
      t.technician_name.toLowerCase().includes(technician_name.toLowerCase()),
    );
    if (!tech) {
      return { results: [], total: 0, _note: `No technician matching "${technician_name}" found` };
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
  return { results: slim, total: result.length, _truncated: result.length > 50 };
}

function query_assets({ status, location_id, criticality } = {}) {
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
  return { results: slim, total: result.length, _truncated: result.length > 50 };
}

function query_technicians({ location_id } = {}) {
  let result = ALM_DB.technicians;
  if (location_id) result = result.filter((t) => t.home_location_id === location_id);
  return result.map((t) => ({
    id: t.technician_id,
    name: t.technician_name,
    primary_skill: t.primary_skill,
    home_location: ALM_DB.locMap[t.home_location_id]?.location_name ?? t.home_location_id,
  }));
}

function get_asset_work_orders({ asset_id } = {}) {
  const asset = ALM_DB.assetMap[asset_id];
  if (!asset) return { error: `Asset "${asset_id}" not found` };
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
  return { asset_name: asset.asset_name, results: wos, total: wos.length };
}

function count_by_field({ table, field, filter_field, filter_value } = {}) {
  let rows;
  if (table === 'work_orders') rows = ALM_DB.workOrders;
  else if (table === 'assets') rows = ALM_DB.assets;
  else return { error: `Unknown table "${table}". Use "work_orders" or "assets".` };

  if (filter_field && filter_value) {
    rows = rows.filter((r) => String(r[filter_field]) === String(filter_value));
  }

  const counts = {};
  for (const row of rows) {
    const val = String(row[field] ?? 'unknown');
    counts[val] = (counts[val] ?? 0) + 1;
  }
  return { table, field, counts, total: rows.length };
}

function get_locations() {
  return ALM_DB.locations.map((l) => ({
    id: l.location_id,
    name: l.location_name,
    region: l.region,
    country: l.country,
  }));
}

function query_risk_events({ severity, status, risk_type, datasource_name } = {}) {
  let result = riskEvents;
  if (severity)       result = result.filter((r) => r.severity === severity);
  if (status)         result = result.filter((r) => r.status === status);
  if (risk_type)      result = result.filter((r) => r.risk_type.toLowerCase().includes(risk_type.toLowerCase()));
  if (datasource_name) result = result.filter((r) => r.datasource_name.toLowerCase().includes(datasource_name.toLowerCase()));
  return { results: result, total: result.length };
}

function query_vulnerabilities({ severity, status, category, datasource_name } = {}) {
  let result = vulnerabilities;
  if (severity)       result = result.filter((v) => v.severity === severity);
  if (status)         result = result.filter((v) => v.status === status);
  if (category)       result = result.filter((v) => v.category.toLowerCase().includes(category.toLowerCase()));
  if (datasource_name) result = result.filter((v) => v.datasource_name.toLowerCase().includes(datasource_name.toLowerCase()));
  return { results: result, total: result.length };
}

// ─── Dispatcher ───────────────────────────────────────────────────────────────

export function executeTool(name, input) {
  switch (name) {
    case 'query_work_orders':     return query_work_orders(input);
    case 'query_assets':          return query_assets(input);
    case 'query_technicians':     return query_technicians(input);
    case 'get_asset_work_orders': return get_asset_work_orders(input);
    case 'count_by_field':        return count_by_field(input);
    case 'get_locations':         return get_locations();
    case 'query_risk_events':     return query_risk_events(input);
    case 'query_vulnerabilities': return query_vulnerabilities(input);
    default:                      return { error: `Unknown tool: ${name}` };
  }
}

// ─── Claude Tool Definitions ──────────────────────────────────────────────────

export const ALM_TOOLS = [
  {
    name: 'query_work_orders',
    description: 'Filter and list work orders. Use to answer questions about work order status, priority, assignments, or counts.',
    input_schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['Open', 'Closed', 'In Progress', 'Scheduled', 'Will Not Fix'],
          description: 'Filter by work order status',
        },
        priority: {
          type: 'string',
          enum: ['Low', 'Medium', 'High', 'Critical'],
          description: 'Filter by priority',
        },
        technician_name: {
          type: 'string',
          description: 'Partial name match for the assigned technician, e.g. "Wei" or "Daniel"',
        },
        asset_id: {
          type: 'string',
          description: 'Exact asset ID, e.g. "AST-014"',
        },
      },
    },
  },
  {
    name: 'query_assets',
    description: 'Filter and list assets. Use to answer questions about asset health, status, or criticality.',
    input_schema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['Green', 'Yellow', 'Red'],
          description: 'Filter by asset health status',
        },
        location_id: {
          type: 'string',
          enum: ['LOC-001', 'LOC-002', 'LOC-003'],
          description: 'Filter by site: LOC-001=Taichung, LOC-002=Boulder, LOC-003=Austin',
        },
        criticality: {
          type: 'string',
          enum: ['Low', 'Medium', 'High'],
          description: 'Filter by criticality rating',
        },
      },
    },
  },
  {
    name: 'query_technicians',
    description: 'List technicians, optionally filtered by home location.',
    input_schema: {
      type: 'object',
      properties: {
        location_id: {
          type: 'string',
          enum: ['LOC-001', 'LOC-002', 'LOC-003'],
          description: 'Filter by home location: LOC-001=Taichung, LOC-002=Boulder, LOC-003=Austin',
        },
      },
    },
  },
  {
    name: 'get_asset_work_orders',
    description: 'Get all work orders for a specific asset by its ID.',
    input_schema: {
      type: 'object',
      properties: {
        asset_id: {
          type: 'string',
          description: 'Exact asset ID, e.g. "AST-014"',
        },
      },
      required: ['asset_id'],
    },
  },
  {
    name: 'count_by_field',
    description: 'Count records grouped by a field. Good for aggregate questions like "how many work orders are open?" or "how many red assets are there?"',
    input_schema: {
      type: 'object',
      properties: {
        table: {
          type: 'string',
          enum: ['work_orders', 'assets'],
          description: 'Which table to aggregate',
        },
        field: {
          type: 'string',
          description: 'Field to group by, e.g. "status", "priority", "criticality"',
        },
        filter_field: {
          type: 'string',
          description: 'Optional: field to pre-filter on before counting',
        },
        filter_value: {
          type: 'string',
          description: 'Optional: value to match for filter_field',
        },
      },
      required: ['table', 'field'],
    },
  },
  {
    name: 'get_locations',
    description: 'List all manufacturing locations with their IDs, names, and regions.',
    input_schema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'query_risk_events',
    description: 'Filter and list Guardium data security risk events. Use for questions about data exposure, policy violations, exfiltration, retention issues, or any security risk events.',
    input_schema: {
      type: 'object',
      properties: {
        severity: {
          type: 'string',
          enum: ['High', 'Medium', 'Low'],
          description: 'Filter by severity level',
        },
        status: {
          type: 'string',
          enum: ['Open', 'Investigating', 'Closed'],
          description: 'Filter by event status',
        },
        risk_type: {
          type: 'string',
          description: 'Partial match on risk type, e.g. "exfiltration", "exposure", "retention"',
        },
        datasource_name: {
          type: 'string',
          description: 'Partial match on data source name, e.g. "userdb", "iceberg", "kafka"',
        },
      },
    },
  },
  {
    name: 'query_vulnerabilities',
    description: 'Filter and list Guardium vulnerability findings. Use for questions about security vulnerabilities, CVEs, misconfigurations, or compliance gaps across data sources.',
    input_schema: {
      type: 'object',
      properties: {
        severity: {
          type: 'string',
          enum: ['High', 'Medium', 'Low'],
          description: 'Filter by severity level',
        },
        status: {
          type: 'string',
          enum: ['Open', 'Closed'],
          description: 'Filter by finding status',
        },
        category: {
          type: 'string',
          description: 'Partial match on category, e.g. "Encryption", "Authorization", "Auditing", "Authentication"',
        },
        datasource_name: {
          type: 'string',
          description: 'Partial match on data source name, e.g. "userdb", "redis", "kafka"',
        },
      },
    },
  },
];
