/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * MCP client layer for the Solis chat service.
 *
 * Connects lazily to all configured MCP servers on first use, discovers their
 * tools, and routes tool calls to the correct server. To point at a real
 * product backend instead of the local mock, change the URL in MCP_SERVERS.
 */

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

/**
 * MCP server registry. Each entry is a product backend.
 * Swap these URLs to connect to real product MCP servers.
 */
const MCP_SERVERS = {
  alm:      'http://localhost:5173/mcp/alm',
  guardium: 'http://localhost:5173/mcp/guardium',
  concert:  'http://localhost:5173/mcp/concert',
};

/** @type {{ toolMap: Map<string, Client>, anthropicTools: object[] } | null} */
let _state = null;

async function init() {
  if (_state) return _state;

  const entries = await Promise.all(
    Object.entries(MCP_SERVERS).map(async ([, url]) => {
      const client = new Client({ name: 'solis-chat', version: '1.0.0' });
      await client.connect(new StreamableHTTPClientTransport(new URL(url)));
      const { tools } = await client.listTools();
      return { client, tools };
    }),
  );

  const toolMap = new Map();
  const anthropicTools = [];

  for (const { client, tools } of entries) {
    for (const tool of tools) {
      toolMap.set(tool.name, client);
      anthropicTools.push({
        name: tool.name,
        description: tool.description,
        input_schema: tool.inputSchema,
      });
    }
  }

  _state = { toolMap, anthropicTools };
  return _state;
}

/**
 * Returns Anthropic-formatted tool definitions discovered from all MCP servers.
 * Cached after first call.
 */
export async function getTools() {
  return (await init()).anthropicTools;
}

/**
 * Calls a tool by name on whichever MCP server registered it.
 * Returns the tool result as a JSON string ready for use as tool_result content.
 */
export async function callTool(name, input) {
  const { toolMap } = await init();
  const client = toolMap.get(name);
  if (!client) return JSON.stringify({ error: `Unknown tool: ${name}` });
  const result = await client.callTool({ name, arguments: input });
  return result.content[0]?.text ?? '{}';
}
