/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { sendChatMessage } from '../api/chat';
import {
  createSession,
  updateSession,
  refreshSessionTitle,
} from '../api/sidekickSessions';

/**
 * Shared context for the Sidekick panel.
 *
 * userIntent shape:
 *   {
 *     verb: string|null,   // Mode: Monitor | Analyze | Compose | Operate
 *     noun: string|null,   // Domain object: e.g. "Work Order", "Asset"
 *     intent: string|null  // Combined: e.g. "Monitor Work Order"
 *   }
 *
 * workspaceTabs shape:
 *   Array<{
 *     id: number,
 *     type: 'Monitor'|'Analyze'|'Compose'|'Operate',
 *     label: string,
 *     workspaceConfig?: Array<{ datasetId: string, title: string }>,
 *     state?: object
 *   }>
 *
 * messages / isLoading are stored here so chat state persists when
 * switching between minimized and maximized views (which unmount/remount
 * AssistantTab as separate component instances).
 */
const SidekickContext = createContext(null);

export const SidekickProvider = ({ children }) => {
  const [sessionId, setSessionId] = useState(null);
  const [userIntent, setUserIntent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [workspaceTabs, setWorkspaceTabs] = useState([]);
  // 0 = Overview, 1..n = workspace tabs
  const [activeWorkspaceIndex, setActiveWorkspaceIndex] = useState(0);
  // 0 = Overview tab, 1 = Assistant tab (non-maximized panel)
  const [activePanelTab, setActivePanelTab] = useState(0);

  // ── Workspace ref registry ─────────────────────────────────────────────────
  // Each mounted workspace component registers its imperative handle here so
  // sendMessage can read live state and execute returned canvas actions.
  const workspaceRefs = useRef({});

  const registerWorkspace = useCallback((tabId, ref) => {
    workspaceRefs.current[tabId] = ref;
  }, []);

  const unregisterWorkspace = useCallback((tabId) => {
    delete workspaceRefs.current[tabId];
  }, []);

  // Returns the current canvas state of the active workspace (if any).
  const getActiveWorkspaceContext = useCallback(() => {
    const activeTabId = workspaceTabs[activeWorkspaceIndex - 1]?.id;
    if (!activeTabId) return null;
    const ref = workspaceRefs.current[activeTabId];
    return ref?.current ? ref.current.getState() : null;
  }, [workspaceTabs, activeWorkspaceIndex]);

  // Returns the new tab so callers can use it synchronously before React
  // commits the state update (avoids stale-closure reads in sendMessage).
  const addWorkspaceTab = (intent, workspaceConfig = null) => {
    if (!intent?.verb) return null;
    const newTab = {
      id: Date.now(),
      type: intent.verb,
      label: intent.intent || intent.verb,
      ...(workspaceConfig ? { workspaceConfig } : {}),
    };
    setWorkspaceTabs((prev) => [...prev, newTab]);
    // New tab index = current length + 1 (Overview occupies index 0)
    setActiveWorkspaceIndex(workspaceTabs.length + 1);
    setIsMaximized(true);
    return newTab;
  };

  const sendMessage = async (text) => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const userMessage = { id: Date.now(), role: 'user', content: text, timestamp };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    try {
      const userRole = localStorage.getItem('sidekick-user-role') || '';
      const companyContext = localStorage.getItem('sidekick-company-context') || '';
      const workspaceContext = getActiveWorkspaceContext();
      const { intent, message: assistantMessage, workspaceConfig, workspaceActions } = await sendChatMessage(text, userRole, workspaceContext, companyContext);
      setUserIntent(intent);

      // Build the tabs array for persistence before React commits the state
      // update — addWorkspaceTab returns the new tab synchronously.
      // Skip opening a new workspace if Claude instead chose to apply canvas
      // actions to the already-active workspace.
      let currentTabs = workspaceTabs;
      if (intent.verb && !workspaceActions?.length) {
        const newTab = addWorkspaceTab(intent, workspaceConfig ?? null);
        if (newTab) currentTabs = [...workspaceTabs, newTab];
      }

      const fullAssistantMessage = {
        ...assistantMessage,
        id: Date.now() + 1,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      };
      setMessages((prev) => [...prev, fullAssistantMessage]);

      // Execute any workspace actions the assistant requested
      if (workspaceActions?.length) {
        const activeTabId = workspaceTabs[activeWorkspaceIndex - 1]?.id;
        const ref = activeTabId ? workspaceRefs.current[activeTabId] : null;
        if (ref?.current?.applyActions) {
          ref.current.applyActions(workspaceActions);
        }
      }

      // Session persistence — capture the full updated messages inline to
      // avoid a stale-closure read of the `messages` state variable.
      const updatedMessages = [...messages, userMessage, fullAssistantMessage];

      let activeSessionId = sessionId;
      if (!activeSessionId) {
        const session = await createSession({ messages: updatedMessages, tabs: currentTabs });
        activeSessionId = session.id;
        setSessionId(activeSessionId);
      } else {
        await updateSession(activeSessionId, { messages: updatedMessages, tabs: currentTabs });
      }
      refreshSessionTitle(activeSessionId, updatedMessages).catch(console.error);
    } catch (error) {
      console.error('Chat request failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Merges serializable workspace state into the matching tab entry.
  const updateWorkspaceState = useCallback((tabId, state) => {
    setWorkspaceTabs((prev) =>
      prev.map((tab) => (tab.id === tabId ? { ...tab, state } : tab))
    );
  }, []);

  // Keep a ref so the debounced save always reads the latest messages without
  // needing messages in the dependency array (which would cause extra saves).
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  // Auto-save when workspace state changes (canvas edits between messages).
  useEffect(() => {
    if (!sessionId) return;
    const timer = setTimeout(() => {
      updateSession(sessionId, { messages: messagesRef.current, tabs: workspaceTabs }).catch(
        console.error
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, [workspaceTabs, sessionId]); // eslint-disable-line react-hooks/exhaustive-deps

  const newSession = () => {
    setSessionId(null);
    setMessages([]);
    setWorkspaceTabs([]);
    setActiveWorkspaceIndex(0);
    setUserIntent(null);
  };

  const removeWorkspaceTab = (id) => {
    const removedIdx = workspaceTabs.findIndex((t) => t.id === id) + 1;
    setWorkspaceTabs((prev) => prev.filter((t) => t.id !== id));
    setActiveWorkspaceIndex((curr) => {
      if (curr > removedIdx) return curr - 1;
      if (curr === removedIdx) return Math.max(0, removedIdx - 1);
      return curr;
    });
  };

  return (
    <SidekickContext.Provider
      value={{
        sessionId,
        setSessionId,
        userIntent,
        setUserIntent,
        messages,
        setMessages,
        isLoading,
        setIsLoading,
        isMaximized,
        setIsMaximized,
        workspaceTabs,
        setWorkspaceTabs,
        activeWorkspaceIndex,
        setActiveWorkspaceIndex,
        activePanelTab,
        setActivePanelTab,
        addWorkspaceTab,
        removeWorkspaceTab,
        updateWorkspaceState,
        registerWorkspace,
        unregisterWorkspace,
        newSession,
        sendMessage,
      }}
    >
      {children}
    </SidekickContext.Provider>
  );
};

/**
 * Hook to access Sidekick shared state.
 * Must be used within a <SidekickProvider>.
 */
export const useSidekick = () => {
  const context = useContext(SidekickContext);
  if (!context) {
    throw new Error('useSidekick must be used within a SidekickProvider');
  }
  return context;
};
