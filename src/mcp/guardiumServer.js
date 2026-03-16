/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * MCP server for the Guardium data security domain.
 * Exposes risk events and vulnerability findings as MCP tools.
 * Mounted at POST /mcp/guardium in the Express app.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import { datasets as securityDatasets } from '../service/datasets/data-security.js';

const riskEvents = securityDatasets.find((d) => d.id === 'guardium-risk-events').rows;
const vulnerabilities = securityDatasets.find((d) => d.id === 'guardium-vulnerabilities').rows;

const server = new McpServer({ name: 'guardium', version: '1.0.0' });

// ─── Tools ────────────────────────────────────────────────────────────────────

server.tool(
  'query_risk_events',
  'Filter and list Guardium data security risk events. Use for questions about data exposure, policy violations, exfiltration, retention issues, or any security risk events.',
  {
    severity: z.enum(['High', 'Medium', 'Low']).optional(),
    status: z.enum(['Open', 'Investigating', 'Closed']).optional(),
    risk_type: z.string().optional().describe('Partial match on risk type, e.g. "exfiltration", "exposure", "retention"'),
    datasource_name: z.string().optional().describe('Partial match on data source name, e.g. "userdb", "iceberg", "kafka"'),
  },
  async ({ severity, status, risk_type, datasource_name }) => {
    let result = riskEvents;
    if (severity)        result = result.filter((r) => r.severity === severity);
    if (status)          result = result.filter((r) => r.status === status);
    if (risk_type)       result = result.filter((r) => r.risk_type.toLowerCase().includes(risk_type.toLowerCase()));
    if (datasource_name) result = result.filter((r) => r.datasource_name.toLowerCase().includes(datasource_name.toLowerCase()));
    return { content: [{ type: 'text', text: JSON.stringify({ results: result, total: result.length }) }] };
  },
);

server.tool(
  'query_vulnerabilities',
  'Filter and list Guardium vulnerability findings. Use for questions about security vulnerabilities, misconfigurations, or compliance gaps across data sources.',
  {
    severity: z.enum(['High', 'Medium', 'Low']).optional(),
    status: z.enum(['Open', 'Closed']).optional(),
    category: z.string().optional().describe('Partial match on category, e.g. "Encryption", "Authorization", "Auditing"'),
    datasource_name: z.string().optional().describe('Partial match on data source name, e.g. "userdb", "redis", "kafka"'),
  },
  async ({ severity, status, category, datasource_name }) => {
    let result = vulnerabilities;
    if (severity)        result = result.filter((v) => v.severity === severity);
    if (status)          result = result.filter((v) => v.status === status);
    if (category)        result = result.filter((v) => v.category.toLowerCase().includes(category.toLowerCase()));
    if (datasource_name) result = result.filter((v) => v.datasource_name.toLowerCase().includes(datasource_name.toLowerCase()));
    return { content: [{ type: 'text', text: JSON.stringify({ results: result, total: result.length }) }] };
  },
);

// ─── Express handler ──────────────────────────────────────────────────────────

export async function handleMcpRequest(req, res) {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
}
