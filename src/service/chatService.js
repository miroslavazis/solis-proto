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

const SYSTEM_PROMPT = `You are a helpful AI assistant for an asset lifecycle management system called Solis.

Always begin your response with a single sentence that naturally summarizes what you think the user is trying to do — written in plain language, not using the raw intent labels. Use phrasing like "It sounds like you want to..." or "It looks like you're trying to..." based on the detected intent provided in the context below. Then follow with a concise, helpful reply. Keep the full response to 2–4 sentences unless more detail is clearly needed.

You have access to tools that query live data. Use them when the user asks factual questions about work orders, assets, technicians, locations, data security risk events, or vulnerabilities.`;

/**
 * Calls Claude with MCP-sourced tools, handling the tool-use agentic loop.
 * Tools are discovered dynamically from the configured MCP servers.
 * Resolves to the final text response once Claude reaches end_turn.
 */
async function runWithTools(systemPrompt, userMessage) {
  const messages = [{ role: 'user', content: userMessage }];
  const tools = await getTools();
  const MAX_ITERATIONS = 3;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      system: systemPrompt,
      tools,
      messages,
    });

    if (response.stop_reason === 'end_turn') {
      return (
        response.content.find((b) => b.type === 'text')?.text?.trim() ??
        'I was unable to generate a response. Please try again.'
      );
    }

    if (response.stop_reason === 'tool_use') {
      messages.push({ role: 'assistant', content: response.content });
      const toolResults = await Promise.all(
        response.content
          .filter((b) => b.type === 'tool_use')
          .map(async (b) => ({
            type: 'tool_result',
            tool_use_id: b.id,
            content: await callTool(b.name, b.input),
          })),
      );
      messages.push({ role: 'user', content: toolResults });
      continue;
    }

    // max_tokens or other stop reason — return what we have
    return (
      response.content.find((b) => b.type === 'text')?.text?.trim() ??
      'Response was cut off. Please try again.'
    );
  }

  return 'I reached the tool-call limit. Please rephrase your question.';
}

/**
 * Classifies the user's intent and generates a Claude-powered chat response.
 * When the intent verb is "Operate", also generates a workspace layout config
 * in parallel with the chat response (no extra sequential latency).
 *
 * @param {string} message - The raw user message
 * @returns {Promise<{
 *   intent: { verb: string|null, noun: string|null, intent: string|null },
 *   responseText: string,
 *   workspaceConfig: Array<{ datasetId: string, title: string }>|null
 * }>}
 */
export const getChatResponse = async (message, userRole = '') => {
  // Step 1: Classify intent (must complete before steps 2 & 3 so we have the noun)
  const intent = await resolveIntent(message);

  // Step 2: Build intent context to guide the chat response
  const intentContext = intent.intent
    ? `Detected user intent — Mode: "${intent.verb}", Domain object: "${intent.noun}" (combined: "${intent.intent}").`
    : 'No specific intent could be classified from this message.';

  const roleContext = userRole ? `\n\nUser context: ${userRole}` : '';

  // Step 3: Generate chat response and (if Operate) workspace config in parallel
  const [responseText, workspaceConfig] = await Promise.all([
    runWithTools(
      `${SYSTEM_PROMPT}${roleContext}\n\nIntent context: ${intentContext}`,
      message,
    ),
    intent.verb === 'Operate'
      ? generateWorkspaceConfig(intent.noun)
      : Promise.resolve(null),
  ]);

  return { intent, responseText, workspaceConfig };
};
