/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useEffect, useRef, useState } from 'react';
import {
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Button,
} from '@carbon/react';
import { Close, Minimize, Settings } from '@carbon/icons-react';
import classNames from 'classnames';
import { SidekickHeader } from './SidekickHeader';
import { OverviewTab } from './tabs/OverviewTab';
import { AssistantTab } from './tabs/AssistantTab';
import { WorkspaceTab } from './tabs/WorkspaceTab';
import { ChatInput } from './chat/ChatInput';
import { SessionsPanel } from './sessions/SessionsPanel';
import { useSidekick } from '../../context/SidekickContext';

export const SidekickPanel = ({ open, onClose }) => {
  const {
    isMaximized,
    setIsMaximized,
    isLoading,
    workspaceTabs,
    activeWorkspaceIndex,
    setActiveWorkspaceIndex,
    removeWorkspaceTab,
    sendMessage,
  } = useSidekick();

  const [activePanelTab, setActivePanelTab] = useState(0);
  const [showSessions, setShowSessions] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    if (open) {
      panelRef.current?.focus();
    }
  }, [open]);

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      className={classNames('cs--sidekick-panel', {
        'cs--sidekick-panel--open': open,
        'cs--sidekick-panel--maximized': isMaximized,
      })}
      role="complementary"
      aria-label="Sidekick assistant panel"
      aria-hidden={!open}
    >
      {isMaximized ? (
        <div className="cs--maximized-body">
          <div className="cs--maximized-sessions">
            <SessionsPanel />
          </div>
          <div className="cs--maximized-overview">
            <Tabs
              selectedIndex={activeWorkspaceIndex}
              onChange={({ selectedIndex }) => setActiveWorkspaceIndex(selectedIndex)}
            >
              <div className="cs--sidekick-header">
                <TabList aria-label="Overview panel">
                  <Tab>Overview</Tab>
                  {workspaceTabs.map((tab) => (
                    <Tab key={tab.id}>
                      <span className="cs--workspace-tab-label">
                        {tab.label}
                        <span
                          role="button"
                          tabIndex={0}
                          className="cs--workspace-tab-close"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeWorkspaceTab(tab.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.stopPropagation();
                              removeWorkspaceTab(tab.id);
                            }
                          }}
                          aria-label={`Close ${tab.label}`}
                        >
                          <Close size={12} />
                        </span>
                      </span>
                    </Tab>
                  ))}
                </TabList>
              </div>
              <TabPanels>
                <TabPanel>
                  <OverviewTab isMaximized={isMaximized} />
                </TabPanel>
                {workspaceTabs.map((tab) => (
                  <TabPanel key={tab.id}>
                    <WorkspaceTab
                      type={tab.type}
                      label={tab.label}
                      id={tab.id}
                      workspaceConfig={tab.workspaceConfig}
                    />
                  </TabPanel>
                ))}
              </TabPanels>
            </Tabs>
          </div>
          <div className="cs--maximized-assistant">
            <Tabs>
              <div className="cs--sidekick-header">
                <TabList aria-label="Assistant panel">
                  <Tab>Assistant</Tab>
                </TabList>
                <div className="cs--sidekick-header__actions">
                  <Button
                    kind="ghost"
                    size="sm"
                    hasIconOnly
                    renderIcon={Settings}
                    iconDescription="Settings"
                    onClick={() => console.log('settings')}
                    tooltipPosition="bottom"
                    tooltipAlignment="center"
                  />
                  <Button
                    kind="ghost"
                    size="sm"
                    hasIconOnly
                    renderIcon={Minimize}
                    iconDescription="Minimize sidekick"
                    onClick={() => setIsMaximized(false)}
                    tooltipPosition="bottom"
                    tooltipAlignment="center"
                  />
                  <Button
                    kind="ghost"
                    size="sm"
                    hasIconOnly
                    renderIcon={Close}
                    iconDescription="Close sidekick"
                    onClick={onClose}
                    tooltipPosition="bottom"
                    tooltipAlignment="end"
                  />
                </div>
              </div>
              <TabPanels>
                <TabPanel>
                  <AssistantTab />
                </TabPanel>
              </TabPanels>
            </Tabs>
            <ChatInput onSend={sendMessage} disabled={isLoading} />
          </div>
        </div>
      ) : (
        <>
          <Tabs
            selectedIndex={activePanelTab}
            onChange={({ selectedIndex }) => {
              setActivePanelTab(selectedIndex);
              setShowSessions(false);
            }}
          >
            <SidekickHeader
              onClose={onClose}
              onMaximize={() => setIsMaximized((prev) => !prev)}
              isMaximized={isMaximized}
              onToggleSessions={() => setShowSessions((prev) => !prev)}
              sessionsOpen={showSessions}
            />
            <TabPanels>
              <TabPanel>
                <OverviewTab isMaximized={isMaximized} />
              </TabPanel>
              <TabPanel>
                <AssistantTab />
              </TabPanel>
            </TabPanels>
          </Tabs>
          {showSessions && (
            <SessionsPanel hideHeader onClose={() => setShowSessions(false)} />
          )}
          <ChatInput
            onSend={(text) => {
              setShowSessions(false);
              setActivePanelTab(1);
              sendMessage(text);
            }}
            disabled={isLoading}
          />
        </>
      )}

    </div>
  );
};

export default SidekickPanel;
