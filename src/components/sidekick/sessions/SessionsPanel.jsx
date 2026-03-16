/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect } from 'react';
import { Button, Search } from '@carbon/react';
import { Add, TrashCan, RecentlyViewed, ArrowLeft } from '@carbon/icons-react';
import { getSessions, getSession, deleteSession } from '../../../api/sidekickSessions';
import { useSidekick } from '../../../context/SidekickContext';

// ─── Date grouping ────────────────────────────────────────────────────────────

const GROUP_LABELS = ['Today', 'Yesterday', 'This Week', 'Older'];

const getGroup = (isoDate) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const d = new Date(isoDate);
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());

  if (day >= today) return 'Today';
  if (day >= yesterday) return 'Yesterday';
  if (day >= weekAgo) return 'This Week';
  return 'Older';
};

const groupSessions = (sessions) => {
  const groups = { Today: [], Yesterday: [], 'This Week': [], Older: [] };
  for (const session of sessions) {
    groups[getGroup(session.updated_at)].push(session);
  }
  return groups;
};

// ─── Component ────────────────────────────────────────────────────────────────

export const SessionsPanel = ({ onClose, hideHeader }) => {
  const { sessionId, setSessionId, setMessages, setWorkspaceTabs, setActiveWorkspaceIndex, newSession } = useSidekick();

  const [allSessions, setAllSessions] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getSessions()
      .then(setAllSessions)
      .catch((err) => console.error('Failed to load sessions:', err));
  }, [sessionId]); // refetch whenever a new session is saved

  const filtered = query.trim()
    ? allSessions.filter((s) =>
        s.title.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : allSessions;

  const groups = groupSessions(filtered);

  const handleSessionClick = async (id) => {
    try {
      const session = await getSession(id);
      setSessionId(session.id);
      setMessages(session.messages);
      setWorkspaceTabs(session.tabs);
      setActiveWorkspaceIndex(0); // always land on Overview; avoids out-of-bounds crash when tab counts differ
      onClose?.();
    } catch (err) {
      console.error('Failed to restore session:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSession(id);
      setAllSessions((prev) => prev.filter((s) => s.id !== id));
      if (id === sessionId) setSessionId(null);
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  };

  return (
    <div className="cs--sessions-panel">
      {!hideHeader && (
        <div className="cs--sessions-panel__header">
          {onClose && (
            <button type="button" className="cs--sessions-panel__back" aria-label="Back" onClick={onClose}>
              <ArrowLeft size={16} />
            </button>
          )}
          <RecentlyViewed size={16} className="cs--sessions-panel__icon" />
          <span className="cs--sessions-panel__title">Sessions</span>
        </div>
      )}

      <div className="cs--sessions-panel__search">
        <Search
          size="sm"
          placeholder="Search sessions"
          labelText="Search sessions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
        />
      </div>

      <div className="cs--sessions-panel__new">
        <Button
          kind="primary"
          size="sm"
          renderIcon={Add}
          onClick={() => { newSession(); onClose?.(); }}
        >
          New Session
        </Button>
      </div>

      <div className="cs--sessions-panel__list">
        {GROUP_LABELS.map((label) => {
          const items = groups[label];
          if (!items.length) return null;
          return (
            <div key={label} className="cs--sessions-group">
              <p className="cs--sessions-group__label">{label}</p>
              {items.map((session) => (
                <div
                  key={session.id}
                  className={`cs--sessions-item${session.id === sessionId ? ' cs--sessions-item--active' : ''}`}
                >
                  <button
                    type="button"
                    className="cs--sessions-item__label"
                    onClick={() => handleSessionClick(session.id)}
                    title={session.title}
                  >
                    {session.title}
                  </button>
                  <button
                    type="button"
                    className="cs--sessions-item__delete"
                    aria-label={`Delete ${session.title}`}
                    onClick={(e) => { e.stopPropagation(); handleDelete(session.id); }}
                  >
                    <TrashCan size={16} />
                  </button>
                </div>
              ))}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="cs--sessions-panel__empty">
            {query ? 'No matching sessions.' : 'No sessions yet.'}
          </p>
        )}
      </div>
    </div>
  );
};
