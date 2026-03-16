/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * MCP server for the IBM Concert application observability domain.
 * Exposes application inventory and security summary data as MCP tools.
 * Mounted at POST /mcp/concert in the Express app.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import { datasets as observabilityDatasets } from '../service/datasets/observability.js';

const appInventory = observabilityDatasets.find((d) => d.id === 'app-inventory').rows;
const cveBySeverity = observabilityDatasets.find((d) => d.id === 'cve-by-severity').chartData;
const appsByRriticality = observabilityDatasets.find((d) => d.id === 'apps-by-criticality').chartData;
const securityKpis = observabilityDatasets.find((d) => d.id === 'app-security-kpis').metrics;

const server = new McpServer({ name: 'concert', version: '1.0.0' });

// ─── Tools ────────────────────────────────────────────────────────────────────

server.tool(
  'query_applications',
  'Filter and list applications from the Concert inventory. Use for questions about app risk scores, CVEs, criticality, or ownership.',
  {
    criticality: z.enum(['Critical', 'High', 'Moderate']).optional(),
    exposure: z.enum(['Public', 'Private']).optional(),
    owner_team: z.string().optional().describe('Partial match on owner team, e.g. "platform-core", "data-engineering"'),
    inventory_status: z.enum(['new', 'updated', 'unchanged']).optional(),
    min_risk_score: z.number().optional().describe('Return only apps with riskScore >= this value'),
  },
  async ({ criticality, exposure, owner_team, inventory_status, min_risk_score }) => {
    let result = appInventory;
    if (criticality)       result = result.filter((a) => a.criticality === criticality);
    if (exposure)          result = result.filter((a) => a.exposure === exposure);
    if (owner_team)        result = result.filter((a) => a.ownerTeam.toLowerCase().includes(owner_team.toLowerCase()));
    if (inventory_status)  result = result.filter((a) => a.inventoryStatus === inventory_status);
    if (min_risk_score != null) result = result.filter((a) => a.riskScore >= min_risk_score);
    return { content: [{ type: 'text', text: JSON.stringify({ results: result, total: result.length }) }] };
  },
);

server.tool(
  'get_security_summary',
  'Get the high-level Concert security summary: total applications, critical risk count, total CVEs, average risk score, CVE breakdown by severity, and application count by criticality.',
  {},
  async () => {
    const summary = {
      kpis: securityKpis.items,
      cves_by_severity: cveBySeverity,
      apps_by_criticality: appsByRriticality,
    };
    return { content: [{ type: 'text', text: JSON.stringify(summary) }] };
  },
);

// ─── Express handler ──────────────────────────────────────────────────────────

export async function handleMcpRequest(req, res) {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
}
