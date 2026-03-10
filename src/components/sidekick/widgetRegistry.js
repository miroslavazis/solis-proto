/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { AnalyzeWidget } from './widgets/AnalyzeWidget';
import { DataWidget } from './widgets/DataWidget';
import { TeaserWidget } from './widgets/TeaserWidget';
import dataIntegrationConfig from './config/widgets/data-integration.yaml';
import optimizationConfig from './config/widgets/optimization.yaml';
import resilienceConfig from './config/widgets/resilience.yaml';
import vulnerabilitiesConfig from './config/widgets/vulnerabilities.yaml';

/**
 * Maps widget ID strings (used in per-page YAML configs) to a component and
 * an optional config object. When config is present, OverviewTab passes it
 * as the `config` prop; otherwise the component is rendered with no props.
 *
 * Add new widgets here to make them available for page-level configuration.
 */
export const WIDGET_REGISTRY = {
  analyze: { component: AnalyzeWidget },
  'data-integration': { component: TeaserWidget, config: dataIntegrationConfig },
  optimization: { component: TeaserWidget, config: optimizationConfig },
  resilience: { component: DataWidget, config: resilienceConfig },
  vulnerabilities: { component: DataWidget, config: vulnerabilitiesConfig },
};
