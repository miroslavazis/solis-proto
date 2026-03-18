/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Sends a chat message and receives a Claude-generated response along with
 * the classified user intent.
 *
 * @param {string} message - The raw user message
 * @param {string} [userRole] - Free-text description of the user's role
 * @param {object|null} [workspaceContext] - Active workspace state (nodes/edges for Compose, etc.)
 * @param {string} [companyContext] - Free-text description of the user's company and products
 * @returns {Promise<{
 *   intent: { verb: string|null, noun: string|null, intent: string|null },
 *   message: { role: 'assistant', name: 'watsonx', rawText: string, segments: Array },
 *   workspaceConfig: Array<{ datasetId: string, title: string }>|null,
 *   workspaceActions: Array|null
 * }>}
 */
export const sendChatMessage = async (message, userRole = '', workspaceContext = null, companyContext = '') => {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, userRole, companyContext, ...(workspaceContext ? { workspaceContext } : {}) }),
  });

  if (!response.ok) {
    throw new Error(`Chat API error: ${response.status}`);
  }

  return response.json();
};
