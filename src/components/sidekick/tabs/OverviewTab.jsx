/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Grid, Column } from '@carbon/react';
import { WIDGET_REGISTRY } from '../widgetRegistry';
import { ChatInputBar } from '../chat/ChatInputBar';
import { useSidekick } from '../../../context/SidekickContext';

const PRIORITY_LEVELS = [0, 1, 2, 3];

const sortedWidgets = Object.entries(WIDGET_REGISTRY).sort(
  ([, a], [, b]) => a.priority - b.priority
);

const widgetsByPriority = sortedWidgets.reduce((acc, [id, entry]) => {
  const p = entry.priority;
  if (!acc[p]) acc[p] = [];
  acc[p].push([id, entry]);
  return acc;
}, {});

export const OverviewTab = ({ isMaximized }) => {
  const { setActivePanelTab } = useSidekick();

  return (
    <div className="cs--overview-tab">
      <div className="cs--overview-tab__widgets">
        {isMaximized ? (
          PRIORITY_LEVELS.filter((p) => widgetsByPriority[p]?.length).map((p) => (
            <div key={p} className="cs--priority-row">
              <Grid narrow>
                {widgetsByPriority[p]
                  .filter(([, entry]) => !entry.hideWhenMaximized)
                  .map(([id, { component: Widget, config, spanFull }]) => (
                    <Column key={id} sm={4} md={4} lg={spanFull ? 16 : 8}>
                      {config ? <Widget config={config} /> : <Widget />}
                    </Column>
                  ))}
              </Grid>
            </div>
          ))
        ) : (
          sortedWidgets.map(([id, { component: Widget, config }]) =>
            config ? <Widget key={id} config={config} /> : <Widget key={id} />
          )
        )}
      </div>
      {!isMaximized && (
        <ChatInputBar onAfterSend={() => setActivePanelTab(1)} />
      )}
    </div>
  );
};
