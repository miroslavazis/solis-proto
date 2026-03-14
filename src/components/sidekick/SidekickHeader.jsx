/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { TabList, Tab, Button } from '@carbon/react';
import { Close, Maximize, Minimize, RecentlyViewed, Settings } from '@carbon/icons-react';

export const SidekickHeader = ({ onClose, onMaximize, isMaximized, onToggleSessions, sessionsOpen }) => (
  <div className="cs--sidekick-header">
    <TabList aria-label="Sidekick panel navigation">
      <Tab>Overview</Tab>
      <Tab>Assistant</Tab>
    </TabList>

    <div className="cs--sidekick-header__actions">
      <Button
        kind="ghost"
        size="sm"
        hasIconOnly
        renderIcon={RecentlyViewed}
        iconDescription="View sessions"
        onClick={onToggleSessions}
        tooltipPosition="bottom"
        tooltipAlignment="center"
        className={sessionsOpen ? 'cs--sidekick-btn--active' : undefined}
      />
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
        renderIcon={isMaximized ? Minimize : Maximize}
        iconDescription={isMaximized ? 'Minimize sidekick' : 'Maximize sidekick'}
        onClick={onMaximize}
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
);
