/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import { resolveIntent } from './intentService.js';
import { generateWorkspaceConfig } from './analyzeService.js';
import { getTools, callTool } from './mcpClient.js';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a helpful cross-product AI assistant for IBM products, able to help users with a wide range of tasks and questions with their IBM products.

Always begin your response with a single sentence that naturally summarizes what you think the user is trying to do — written in plain language, not using the raw intent labels. Use phrasing like "It sounds like you want to..." or "It looks like you're trying to..." based on the detected intent provided in the context below. Then follow with a concise, helpful reply. Keep the full response to 2–4 sentences unless more detail is clearly needed.

You have access to tools that query live data. Use them when the user asks factual questions about work orders, assets, technicians, locations, data security risk events, or vulnerabilities, and more. For example, if the user asks "What are my open work orders?", you can use the "get_work_orders" tool to get the list of open work orders. If you do not have the information, pretend for now that the user does not have authorization to access the information.`;

// ── Virtual tool: canvas manipulation ─────────────────────────────────────────
// This tool is intercepted client-side and never forwarded to a real backend.
const APPLY_WORKSPACE_ACTIONS_TOOL = {
  name: 'apply_workspace_actions',
  description:
    'Apply structural changes to the integration canvas — add connectors as nodes, connect them with edges. Call this when the user asks to add integrations, build workflows, or modify the canvas.',
  input_schema: {
    type: 'object',
    properties: {
      actions: {
        type: 'array',
        description: 'Ordered list of canvas operations to apply in sequence.',
        items: {
          type: 'object',
          properties: {
            type: {
              type: 'string',
              enum: ['ADD_NODE', 'ADD_EDGE'],
              description: 'Operation type.',
            },
            connectorId: {
              type: 'string',
              description:
                'ADD_NODE only: ID from the connector catalog (e.g. ibm-maximo, amazon-s3, slack).',
            },
            label: {
              type: 'string',
              description: 'ADD_NODE only: optional display label override.',
            },
            tempId: {
              type: 'string',
              description:
                'ADD_NODE only: a short temporary identifier so subsequent ADD_EDGE actions can reference this node.',
            },
            fromTempId: {
              type: 'string',
              description: 'ADD_EDGE only: tempId of the source node.',
            },
            toTempId: {
              type: 'string',
              description: 'ADD_EDGE only: tempId of the destination node.',
            },
          },
          required: ['type'],
        },
      },
    },
    required: ['actions'],
  },
};

// Compact connector ID list for the system prompt context
const CONNECTOR_IDS = [
  // CRM
  'salesforce', 'hubspot', 'dynamics-crm', 'workday', 'oracle-crm',
  // Cloud & Storage
  'amazon-s3', 'amazon-sqs', 'amazon-sns', 'amazon-dynamodb', 'amazon-lambda',
  'amazon-kinesis', 'google-cloud-storage', 'azure-blob', 'ibm-cos', 'box',
  // Communication
  'slack', 'ms-teams', 'gmail', 'email', 'ms-exchange',
  // Databases
  'postgres', 'ibm-db2', 'oracle-db', 'bigquery', 'snowflake', 'redis', 'cloudant', 'databricks',
  // Productivity
  'jira', 'confluence', 'asana', 'github', 'jenkins',
  // Enterprise & ERP
  'servicenow', 'ibm-maximo', 'watsonx-ai', 'watson-discovery',
  'sap-successfactors', 'sap-ariba', 'zendesk', 'docusign',
  // Dev & Generic
  'webhook', 'rest', 'sftp', 'ldap',
  // Marketing
  'mailchimp', 'shopify', 'google-analytics',
].join(', ');

function buildComposeContext(ctx) {
  const nodeList = ctx.nodes.length
    ? ctx.nodes.map((n) => `  - "${n.label}" (id: ${n.id}, connectorId: ${n.connectorId})`).join('\n')
    : '  (empty canvas)';
  const edgeList = ctx.edges.length
    ? ctx.edges.map((e) => `  - ${e.fromNodeId} → ${e.toNodeId}`).join('\n')
    : '  (none)';
  return `\n\nActive workspace: Integration canvas (Compose / App Connect mode)
Current nodes:
${nodeList}
Current edges:
${edgeList}
Available connector IDs: ${CONNECTOR_IDS}

When the user asks to add connectors, build integrations, or modify the canvas, call apply_workspace_actions. Use ADD_NODE with a connectorId from the list above, assign each node a tempId, then use ADD_EDGE with fromTempId/toTempId to connect them.`;
}

/**
 * Calls Claude with MCP-sourced tools and optional virtual tools.
 * Virtual tools are intercepted — their inputs are captured but no real backend
 * call is made. Returns { text, virtualToolCalls }.
 */
async function runWithTools(systemPrompt, userMessage, virtualTools = []) {
  const messages = [{ role: 'user', content: userMessage }];
  const mcpTools = await getTools();
  const allTools = [...mcpTools, ...virtualTools];
  const virtualToolNames = new Set(virtualTools.map((t) => t.name));
  const capturedVirtualCalls = {};
  const MAX_ITERATIONS = 3;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      system: systemPrompt,
      tools: allTools,
      messages,
    });

    if (response.stop_reason === 'end_turn') {
      return {
        text:
          response.content.find((b) => b.type === 'text')?.text?.trim() ??
          'I was unable to generate a response. Please try again.',
        virtualToolCalls: capturedVirtualCalls,
      };
    }

    if (response.stop_reason === 'tool_use') {
      messages.push({ role: 'assistant', content: response.content });
      const toolResults = await Promise.all(
        response.content
          .filter((b) => b.type === 'tool_use')
          .map(async (b) => {
            if (virtualToolNames.has(b.name)) {
              capturedVirtualCalls[b.name] = b.input;
              return {
                type: 'tool_result',
                tool_use_id: b.id,
                content: 'Canvas actions acknowledged and will be applied.',
              };
            }
            return {
              type: 'tool_result',
              tool_use_id: b.id,
              content: await callTool(b.name, b.input),
            };
          }),
      );
      messages.push({ role: 'user', content: toolResults });
      continue;
    }

    // max_tokens or other stop reason
    return {
      text:
        response.content.find((b) => b.type === 'text')?.text?.trim() ??
        'Response was cut off. Please try again.',
      virtualToolCalls: capturedVirtualCalls,
    };
  }

  return {
    text: 'I reached the tool-call limit. Please rephrase your question.',
    virtualToolCalls: capturedVirtualCalls,
  };
}

/**
 * Classifies the user's intent and generates a Claude-powered chat response.
 * When the intent verb is "Operate", also generates a workspace layout config
 * in parallel. When workspaceContext.type is "Compose", attaches canvas context
 * and exposes the apply_workspace_actions virtual tool so Claude can drive the canvas.
 *
 * @param {string} message
 * @param {string} [userRole]
 * @param {{ type: string, nodes: Array, edges: Array }|null} [workspaceContext]
 * @returns {Promise<{
 *   intent: object,
 *   responseText: string,
 *   workspaceConfig: Array|null,
 *   workspaceActions: Array|null
 * }>}
 */
export const getChatResponse = async (message, userRole = '', workspaceContext = null, companyContext = '') => {
  // Step 1: Classify intent
  const intent = await resolveIntent(message);

  // Step 2: Build context strings for the system prompt
  const intentContext = intent.intent
    ? `Detected user intent — Mode: "${intent.verb}", Domain object: "${intent.noun}" (combined: "${intent.intent}").`
    : 'No specific intent could be classified from this message.';

  const roleContext = userRole ? `\n\nUser context: ${userRole}` : '';
  const companyCtx = companyContext ? `\n\nCompany context: ${companyContext}` : '';

  // Step 3: Attach workspace context and virtual tools for Compose canvases
  const virtualTools = [];
  let wsContext = '';
  if (workspaceContext?.type === 'Compose') {
    wsContext = buildComposeContext(workspaceContext);
    virtualTools.push(APPLY_WORKSPACE_ACTIONS_TOOL);
  }

  const systemPrompt = `${SYSTEM_PROMPT}${roleContext}${companyCtx}\n\nIntent context: ${intentContext}${wsContext}`;

  // Step 4: Generate chat response and (if Operate) workspace config in parallel
  const [{ text: responseText, virtualToolCalls }, workspaceConfig] = await Promise.all([
    runWithTools(systemPrompt, message, virtualTools),
    intent.verb === 'Operate'
      ? generateWorkspaceConfig(intent.noun)
      : Promise.resolve(null),
  ]);

  const workspaceActions = virtualToolCalls?.apply_workspace_actions?.actions ?? null;

  return { intent, responseText, workspaceConfig, workspaceActions };
};
