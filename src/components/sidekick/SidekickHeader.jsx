/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
  TabList,
  Tab,
  OverflowMenu,
  OverflowMenuItem,
  Button,
} from '@carbon/react';
import { Close, Maximize, Minimize } from '@carbon/icons-react';

export const SidekickHeader = ({ onClose, onMaximize, isMaximized }) => (
  <div className="cs--sidekick-header">
    <TabList aria-label="Sidekick panel navigation">
      <Tab>Overview</Tab>
      <Tab>Assistant</Tab>
    </TabList>

    <div className="cs--sidekick-header__actions">
      <OverflowMenu
        aria-label="Sidekick options"
        flipped
        size="sm"
        align="bottom-end"
      >
        <OverflowMenuItem
          itemText="Open in full view"
          onClick={() => console.log('full view')}
        />
        <OverflowMenuItem
          itemText="Send feedback"
          onClick={() => console.log('feedback')}
        />
        <OverflowMenuItem
          itemText="Settings"
          onClick={() => console.log('settings')}
        />
      </OverflowMenu>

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
