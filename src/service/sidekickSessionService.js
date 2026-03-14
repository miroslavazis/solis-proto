/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

// ─── DB Initialization ───────────────────────────────────────────────────────

const DB_PATH = './data/sessions.db';

// Ensure data/ directory exists before opening the DB file.
// mkdirSync with recursive: true is a no-op if the directory already exists.
mkdirSync('./data', { recursive: true });

const db = new Database(DB_PATH);

// WAL mode gives better read performance under concurrent HTTP requests.
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id         TEXT PRIMARY KEY,
    title      TEXT NOT NULL,
    messages   TEXT NOT NULL DEFAULT '[]',
    tabs       TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_sessions_updated_at ON sessions(updated_at DESC);
`);

// ─── Title Extraction ────────────────────────────────────────────────────────

/**
 * Derives a session title from the messages array.
 *
 * Finds the first message with role === 'user', extracts its text content,
 * and trims it to 40 characters with a trailing ellipsis if needed.
 * Falls back to 'New Session' when no user message exists.
 *
 * @param {Array<{role: string, content?: string, segments?: Array}>} messages
 * @returns {string}
 */
export const extractTitle = (messages) => {
  const firstUser = messages.find((m) => m.role === 'user');
  if (!firstUser) return 'New Session';

  let text = '';
  if (typeof firstUser.content === 'string' && firstUser.content.trim()) {
    text = firstUser.content;
  } else if (Array.isArray(firstUser.segments)) {
    text = firstUser.segments.map((s) => s.text ?? '').join(' ');
  }

  text = text.trim();
  if (!text) return 'New Session';
  return text.length > 40 ? `${text.slice(0, 40).trimEnd()}...` : text;
};

// ─── Claude-Powered Title Generation ─────────────────────────────────────────

const anthropic = new Anthropic();

/**
 * Uses Claude Haiku to produce a concise 3–5 word session title from the
 * user messages in the conversation. Falls back to `extractTitle` on error.
 *
 * @param {Array} messages
 * @returns {Promise<string>}
 */
export const generateSessionTitle = async (messages) => {
  const userTexts = messages
    .filter((m) => m.role === 'user')
    .map((m) => {
      if (typeof m.content === 'string' && m.content.trim()) return m.content.trim();
      if (Array.isArray(m.segments)) return m.segments.map((s) => s.text ?? '').join(' ').trim();
      return '';
    })
    .filter(Boolean);

  if (!userTexts.length) return extractTitle(messages);

  try {
    const response = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 20,
      system:
        'You are a session-naming assistant. Given the user messages from a chat session, respond with ONLY a short title of 3–5 words — no punctuation, no quotes, no explanation.',
      messages: [{ role: 'user', content: userTexts.join('\n') }],
    });
    const title = response.content[0]?.text?.trim();
    return title || extractTitle(messages);
  } catch {
    return extractTitle(messages);
  }
};

/**
 * Re-generates the session title with Claude and persists it.
 *
 * @param {string} id
 * @param {Array} messages
 * @returns {Promise<{id: string, title: string}>}
 */
export const refreshTitle = async (id, messages) => {
  const title = await generateSessionTitle(messages);
  const now = new Date().toISOString();
  db.prepare('UPDATE sessions SET title = ?, updated_at = ? WHERE id = ?').run(title, now, id);
  return { id, title };
};

// ─── Row Deserializer ────────────────────────────────────────────────────────

const deserialize = ({ messages, tabs, ...rest }) => ({
  ...rest,
  messages: JSON.parse(messages),
  tabs: JSON.parse(tabs),
});

// ─── Queries ─────────────────────────────────────────────────────────────────

/**
 * Returns all sessions sorted by most recently updated, without the full
 * messages payload (lightweight for history list UIs).
 *
 * @returns {Array<{id, title, tabCount, created_at, updated_at}>}
 */
export const listSessions = () => {
  return db
    .prepare(
      `SELECT id, title, json_array_length(tabs) AS tabCount, created_at, updated_at
       FROM sessions
       ORDER BY updated_at DESC`,
    )
    .all();
};

/**
 * Returns the full session by id, or null if not found.
 *
 * @param {string} id
 * @returns {{id, title, messages, tabs, created_at, updated_at} | null}
 */
export const getSession = (id) => {
  const row = db.prepare('SELECT * FROM sessions WHERE id = ?').get(id);
  return row ? deserialize(row) : null;
};

/**
 * Creates a new session. The title is auto-generated from the first user
 * message in the messages array.
 *
 * @param {{ messages: Array, tabs: Array }} param
 * @returns {{id, title, messages, tabs, created_at, updated_at}}
 */
export const createSession = ({ messages, tabs }) => {
  const id = randomUUID();
  const now = new Date().toISOString();
  const title = extractTitle(messages);

  db.prepare(
    `INSERT INTO sessions (id, title, messages, tabs, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
  ).run(id, title, JSON.stringify(messages), JSON.stringify(tabs), now, now);

  return getSession(id);
};

/**
 * Replaces the messages and tabs of an existing session and updates
 * updated_at. The title is never changed after creation.
 *
 * TODO: The tabs array currently stores only metadata ({ id, type, label }).
 * Internal workspace canvas state (e.g. Compose nodes/edges) is not
 * persisted here — canvas content will be empty on session restore.
 *
 * @param {string} id
 * @param {{ messages: Array, tabs: Array }} param
 * @returns {{id, updated_at} | null} null if session not found
 */
export const updateSession = (id, { messages, tabs }) => {
  const now = new Date().toISOString();
  const result = db
    .prepare(
      `UPDATE sessions
       SET messages = ?, tabs = ?, updated_at = ?
       WHERE id = ?`,
    )
    .run(JSON.stringify(messages), JSON.stringify(tabs), now, id);

  return result.changes > 0 ? { id, updated_at: now } : null;
};

/**
 * Deletes a session by id.
 *
 * @param {string} id
 * @returns {boolean} true if deleted, false if not found
 */
export const deleteSession = (id) => {
  const result = db.prepare('DELETE FROM sessions WHERE id = ?').run(id);
  return result.changes > 0;
};
