/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { createContext, useContext, useState } from 'react';
import { INITIAL_MESSAGES } from '../components/sidekick/mockData';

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
 * messages / isLoading are stored here so chat state persists when
 * switching between minimized and maximized views (which unmount/remount
 * AssistantTab as separate component instances).
 */
const SidekickContext = createContext(null);

export const SidekickProvider = ({ children }) => {
  const [userIntent, setUserIntent] = useState(null);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <SidekickContext.Provider
      value={{ userIntent, setUserIntent, messages, setMessages, isLoading, setIsLoading }}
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
