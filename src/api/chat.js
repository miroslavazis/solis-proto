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
 * @returns {Promise<{
 *   intent: { verb: string|null, noun: string|null, intent: string|null },
 *   message: { role: string, name: string, segments: Array }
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
