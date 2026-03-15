/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

const BASE = '/api/sessions';

const handleResponse = async (res) => {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `Sessions API error: ${res.status}`);
  }
  return res.json();
};

/**
 * Returns all sessions (lightweight list — no messages payload).
 *
 * @returns {Promise<Array<{id, title, tabCount, created_at, updated_at}>>}
 */
export const getSessions = () => fetch(BASE).then(handleResponse);

/**
 * Returns the full session by id (includes messages and tabs).
 *
 * @param {string} id
 * @returns {Promise<{id, title, messages, tabs, created_at, updated_at}>}
 */
export const getSession = (id) =>
  fetch(`${BASE}/${id}`).then(handleResponse);

/**
 * Creates a new session and returns it with the server-generated id and title.
 *
 * @param {{ messages: Array, tabs: Array }} payload
 * @returns {Promise<{id, title, messages, tabs, created_at, updated_at}>}
 */
export const createSession = (payload) =>
  fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then(handleResponse);

/**
 * Auto-saves the current state of a session (replaces messages + tabs).
 *
 * @param {string} id
 * @param {{ messages: Array, tabs: Array }} payload
 * @returns {Promise<{id, updated_at}>}
 */
export const updateSession = (id, payload) =>
  fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then(handleResponse);

/**
 * Permanently deletes a session.
 *
 * @param {string} id
 * @returns {Promise<{id, deleted: true}>}
 */
export const deleteSession = (id) =>
  fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handleResponse);

/**
 * Asks the server to re-generate the session title using Claude.
 * Fire-and-forget safe — callers should `.catch(console.error)`.
 *
 * @param {string} id
 * @param {Array} messages - current messages array
 * @returns {Promise<{id, title}>}
 */
export const refreshSessionTitle = (id, messages) =>
  fetch(`${BASE}/${id}/title`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  }).then(handleResponse);
