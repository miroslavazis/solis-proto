/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
  listSessions,
  getSession,
  createSession,
  updateSession,
  deleteSession,
  refreshTitle,
} from './sidekickSessionService.js';

/**
 * GET /api/sessions
 *
 * Returns all sessions sorted by most recently updated, without the full
 * messages payload. Each entry includes tabCount for display in history UIs.
 */
export const getSessions = (_req, res) => {
  try {
    return res.json(listSessions());
  } catch (error) {
    console.error('Session list error:', error);
    return res.status(500).json({ message: 'Failed to retrieve sessions' });
  }
};

/**
 * GET /api/sessions/:id
 *
 * Returns the full session (messages + tabs) for restore.
 */
export const getSessionById = (req, res) => {
  const { id } = req.params;
  try {
    const session = getSession(id);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    return res.json(session);
  } catch (error) {
    console.error('Session fetch error:', error);
    return res.status(500).json({ message: 'Failed to retrieve session' });
  }
};

/**
 * POST /api/sessions
 *
 * Accepts: { messages: Array, tabs: Array }
 * Creates a new session. The title is auto-generated from the first user
 * message. Returns the full session including the server-generated id.
 */
export const createSessionHandler = (req, res) => {
  const { messages, tabs } = req.body;

  if (!Array.isArray(messages) || (tabs !== undefined && !Array.isArray(tabs))) {
    return res.status(400).json({ message: '"messages" and "tabs" must be arrays' });
  }

  try {
    const session = createSession({ messages, tabs: tabs ?? [] });
    return res.status(201).json(session);
  } catch (error) {
    console.error('Session create error:', error);
    return res.status(500).json({ message: 'Failed to create session' });
  }
};

/**
 * PUT /api/sessions/:id
 *
 * Accepts: { messages: Array, tabs: Array }
 * Auto-save endpoint — replaces messages and tabs, updates updated_at.
 * Returns a lightweight { id, updated_at } to keep the round-trip small.
 */
export const updateSessionHandler = (req, res) => {
  const { id } = req.params;
  const { messages, tabs } = req.body;

  if (!Array.isArray(messages) || (tabs !== undefined && !Array.isArray(tabs))) {
    return res.status(400).json({ message: '"messages" and "tabs" must be arrays' });
  }

  try {
    const result = updateSession(id, { messages, tabs: tabs ?? [] });
    if (!result) return res.status(404).json({ message: 'Session not found' });
    return res.json(result);
  } catch (error) {
    console.error('Session update error:', error);
    return res.status(500).json({ message: 'Failed to update session' });
  }
};

/**
 * DELETE /api/sessions/:id
 *
 * Permanently deletes a session.
 */
export const deleteSessionHandler = (req, res) => {
  const { id } = req.params;
  try {
    const deleted = deleteSession(id);
    if (!deleted) return res.status(404).json({ message: 'Session not found' });
    return res.json({ id, deleted: true });
  } catch (error) {
    console.error('Session delete error:', error);
    return res.status(500).json({ message: 'Failed to delete session' });
  }
};

/**
 * PATCH /api/sessions/:id/title
 *
 * Accepts: { messages: Array }
 * Re-generates the session title using Claude and persists it.
 * Returns { id, title }.
 */
export const refreshTitleHandler = async (req, res) => {
  const { id } = req.params;
  const { messages } = req.body;

  if (!Array.isArray(messages)) {
    return res.status(400).json({ message: '"messages" must be an array' });
  }

  try {
    const session = getSession(id);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    const result = await refreshTitle(id, messages);
    return res.json(result);
  } catch (error) {
    console.error('Session title refresh error:', error);
    return res.status(500).json({ message: 'Failed to refresh session title' });
  }
};

export default {
  getSessions,
  getSessionById,
  createSessionHandler,
  updateSessionHandler,
  deleteSessionHandler,
  refreshTitleHandler,
};
