/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { AnalyzeWidget } from './widgets/AnalyzeWidget';
import { DataVizWidget } from './widgets/DataVizWidget';
import { DataWidget } from './widgets/DataWidget';
import { TeaserWidget } from './widgets/TeaserWidget';
import { WelcomeWidget } from './widgets/WelcomeWidget';
import analyzeConfig from './config/widgets/analyze.json';
import dataIntegrationConfig from './config/widgets/data-integration.json';
import guardiumRiskEventsConfig from './config/widgets/guardium-risk-events.json';
import guardiumVulnerabilitiesConfig from './config/widgets/guardium-vulnerabilities.json';
import optimizationConfig from './config/widgets/optimization.json';
import resilienceConfig from './config/widgets/resilience.json';
import welcomeConfig from './config/widgets/welcome.json';

/**
 * Maps widget IDs to a component, an optional config object, and a priority.
 * Priority (sourced from each widget's YAML) controls render order in the
 * Sidekick: 0 = highest, 3 = lowest. OverviewTab sorts by priority and
 * renders all registered widgets on every page.
 */
const BASE_REGISTRY = {
  analyze:           { component: AnalyzeWidget,  priority: analyzeConfig.priority,       hideWhenMaximized: true },
  resilience:        { component: DataWidget,      config: resilienceConfig,                     priority: resilienceConfig.priority },
  vulnerabilities:   { component: DataWidget,      config: guardiumVulnerabilitiesConfig,         priority: guardiumVulnerabilitiesConfig.priority },
  'risk-events':     { component: DataWidget,      config: guardiumRiskEventsConfig,              priority: guardiumRiskEventsConfig.priority },
  optimization:      { component: TeaserWidget,    config: optimizationConfig,             priority: optimizationConfig.priority },
  'data-integration':{ component: TeaserWidget,    config: dataIntegrationConfig,          priority: dataIntegrationConfig.priority },
};

const priority1Count = Object.values(BASE_REGISTRY).filter(
  (w) => w.priority === 1
).length;

export const WIDGET_REGISTRY = {
  welcome: {
    component: WelcomeWidget,
    config: { ...welcomeConfig, priority1Count },
    priority: welcomeConfig.priority,
    spanFull: true,
  },
  ...BASE_REGISTRY,
};
