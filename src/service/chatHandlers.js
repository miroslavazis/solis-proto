/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { getChatResponse } from './chatService.js';

/**
 * POST /api/chat
 *
 * Accepts: { message: string, userRole?: string, companyContext?: string, workspaceContext?: object }
 * Returns: {
 *   intent: { verb: string|null, noun: string|null, intent: string|null },
 *   message: { role: 'assistant', name: 'watsonx', rawText: string, segments: Array },
 *   workspaceConfig: Array<{ datasetId: string, title: string }>|null,
 *   workspaceActions: Array|null
 * }
 *
 * `workspaceConfig` is populated when intent.verb === 'Operate'.
 * `workspaceActions` is populated when Claude invokes the apply_workspace_actions virtual tool.
 */
export const chat = async (req, res) => {
  const { message, userRole, companyContext, workspaceContext } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ message: 'Missing or invalid "message" field' });
  }

  try {
    const { intent, responseText, workspaceConfig, workspaceActions } = await getChatResponse(
      message,
      userRole,
      workspaceContext ?? null,
      companyContext,
    );

    return res.json({
      intent,
      message: {
        role: 'assistant',
        name: 'watsonx',
        rawText: responseText,
        segments: [{ type: 'paragraph', text: responseText }],
      },
      workspaceConfig,
      workspaceActions,
    });
  } catch (error) {
    console.error('Chat error:', error);
    return res.status(500).json({ message: 'Failed to generate response' });
  }
};

