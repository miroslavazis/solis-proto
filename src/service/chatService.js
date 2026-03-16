/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import { resolveIntent } from './intentService.js';
import { generateWorkspaceConfig } from './analyzeService.js';

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a helpful AI assistant for an asset lifecycle management system called Solis.

Always begin your response with a single sentence that naturally summarizes what you think the user is trying to do — written in plain language, not using the raw intent labels. Use phrasing like "It sounds like you want to..." or "It looks like you're trying to..." based on the detected intent provided in the context below. Then follow with a concise, helpful reply. Keep the full response to 2–4 sentences unless more detail is clearly needed.`;

/**
 * Classifies the user's intent and generates a Claude-powered chat response.
 * When the intent verb is "Analyze", also generates a workspace layout config
 * in parallel with the chat response (no extra sequential latency).
 *
 * @param {string} message - The raw user message
 * @returns {Promise<{
 *   intent: { verb: string|null, noun: string|null, intent: string|null },
 *   responseText: string,
 *   workspaceConfig: Array<{ datasetId: string, title: string }>|null
 * }>}
 */
export const getChatResponse = async (message) => {
  // Step 1: Classify intent (must complete before steps 2 & 3 so we have the noun)
  const intent = await resolveIntent(message);

  // Step 2: Build intent context to guide the chat response
  const intentContext = intent.intent
    ? `Detected user intent — Mode: "${intent.verb}", Domain object: "${intent.noun}" (combined: "${intent.intent}").`
    : 'No specific intent could be classified from this message.';

  // Step 3: Generate chat response and (if Operate) workspace config in parallel
  const [response, workspaceConfig] = await Promise.all([
    client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 512,
      system: `${SYSTEM_PROMPT}\n\nIntent context: ${intentContext}`,
      messages: [{ role: 'user', content: message }],
    }),
    intent.verb === 'Operate'
      ? generateWorkspaceConfig(intent.noun)
      : Promise.resolve(null),
  ]);

  const responseText =
    response.content[0]?.text?.trim() ??
    'I was unable to generate a response. Please try again.';

  return { intent, responseText, workspaceConfig };
};

