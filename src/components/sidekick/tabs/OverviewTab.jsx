/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { WIDGET_REGISTRY } from '../widgetRegistry';

export const OverviewTab = ({ widgetIds }) => (
  <div className="cs--overview-tab">
    {widgetIds.map((id) => {
      const entry = WIDGET_REGISTRY[id];
      if (!entry) return null;
      const { component: Widget, config } = entry;
      return config ? <Widget key={id} config={config} /> : <Widget key={id} />;
    })}
  </div>
);
