/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { Tabs, TabPanels, TabPanel } from '@carbon/react';
import classNames from 'classnames';
import { SidekickHeader } from './SidekickHeader';
import { OverviewTab } from './tabs/OverviewTab';
import { AssistantTab } from './tabs/AssistantTab';
import { getSidekickConfig } from './sidekickPageConfig';

export const SidekickPanel = ({ open, onClose }) => {
  const [activeTab, setActiveTab] = useState(0);
  const { pathname } = useLocation();
  const pageConfig = getSidekickConfig(pathname);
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
      })}
      role="complementary"
      aria-label="Sidekick assistant panel"
      aria-hidden={!open}
    >
      <Tabs
        selectedIndex={activeTab}
        onChange={({ selectedIndex }) => setActiveTab(selectedIndex)}
      >
        <SidekickHeader onClose={onClose} onMaximize={() => console.log('maximize')} />

        <TabPanels>
          <TabPanel>
            <OverviewTab widgetIds={pageConfig.widgets} />
          </TabPanel>
          <TabPanel>
            <AssistantTab />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  );
};

export default SidekickPanel;
