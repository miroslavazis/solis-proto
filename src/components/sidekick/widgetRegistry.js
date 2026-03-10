/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { AnalyzeWidget } from './widgets/AnalyzeWidget';
import { DataWidget } from './widgets/DataWidget';
import { TeaserWidget } from './widgets/TeaserWidget';
import analyzeConfig from './config/widgets/analyze.yaml';
import dataIntegrationConfig from './config/widgets/data-integration.yaml';
import optimizationConfig from './config/widgets/optimization.yaml';
import resilienceConfig from './config/widgets/resilience.yaml';
import vulnerabilitiesConfig from './config/widgets/vulnerabilities.yaml';

/**
 * Maps widget IDs to a component, an optional config object, and a priority.
 * Priority (sourced from each widget's YAML) controls render order in the
 * Sidekick: 0 = highest, 3 = lowest. OverviewTab sorts by priority and
 * renders all registered widgets on every page.
 */
export const WIDGET_REGISTRY = {
  analyze:           { component: AnalyzeWidget, priority: analyzeConfig.priority },
  resilience:        { component: DataWidget,   config: resilienceConfig,        priority: resilienceConfig.priority },
  vulnerabilities:   { component: DataWidget,   config: vulnerabilitiesConfig,   priority: vulnerabilitiesConfig.priority },
  optimization:      { component: TeaserWidget, config: optimizationConfig,      priority: optimizationConfig.priority },
  'data-integration':{ component: TeaserWidget, config: dataIntegrationConfig,   priority: dataIntegrationConfig.priority },
};
