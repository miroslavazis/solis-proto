/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { WIDGET_REGISTRY } from '../widgetRegistry';

const sortedWidgets = Object.entries(WIDGET_REGISTRY).sort(
  ([, a], [, b]) => a.priority - b.priority
);

export const OverviewTab = () => (
  <div className="cs--overview-tab">
    {sortedWidgets.map(([id, { component: Widget, config }]) =>
      config ? <Widget key={id} config={config} /> : <Widget key={id} />
    )}
  </div>
);
