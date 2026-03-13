/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { createContext, useContext, useState } from 'react';
import { INITIAL_MESSAGES } from '../components/sidekick/mockData';
import { sendChatMessage } from '../api/chat';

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
 *   Array<{ id: number, type: 'Monitor'|'Analyze'|'Compose'|'Operate', label: string }>
 *
 * messages / isLoading are stored here so chat state persists when
 * switching between minimized and maximized views (which unmount/remount
 * AssistantTab as separate component instances).
 */
const SidekickContext = createContext(null);

export const SidekickProvider = ({ children }) => {
  const [userIntent, setUserIntent] = useState(null);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [workspaceTabs, setWorkspaceTabs] = useState([]);
  // 0 = Overview, 1..n = workspace tabs
  const [activeWorkspaceIndex, setActiveWorkspaceIndex] = useState(0);

  const addWorkspaceTab = (intent) => {
    if (!intent?.verb) return;
    const id = Date.now();
    const newTab = {
      id,
      type: intent.verb,
      label: intent.intent || intent.verb,
    };
    setWorkspaceTabs((prev) => [...prev, newTab]);
    // New tab index = current length + 1 (Overview occupies index 0)
    setActiveWorkspaceIndex(workspaceTabs.length + 1);
    setIsMaximized(true);
  };

  const sendMessage = async (text) => {
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    try {
      const { intent, message: assistantMessage } = await sendChatMessage(text);
      setUserIntent(intent);
      if (intent.verb) {
        addWorkspaceTab(intent);
      }
      setMessages((prev) => [
        ...prev,
        {
          ...assistantMessage,
          id: Date.now() + 1,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }),
        },
      ]);
    } catch (error) {
      console.error('Chat request failed:', error);
    } finally {
      setIsLoading(false);
    }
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
        userIntent,
        setUserIntent,
        messages,
        setMessages,
        isLoading,
        setIsLoading,
        isMaximized,
        setIsMaximized,
        workspaceTabs,
        activeWorkspaceIndex,
        setActiveWorkspaceIndex,
        addWorkspaceTab,
        removeWorkspaceTab,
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
