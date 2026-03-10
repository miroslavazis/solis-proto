/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import dashboardConfig from './config/pages/dashboard.yaml';
import defaultConfig from './config/pages/default.yaml';

/**
 * Maps route path prefixes to their per-page Sidekick configs.
 * Add a new entry here (and a corresponding YAML file) to configure the
 * Sidekick for additional pages.
 */
const PAGE_CONFIGS = {
  '/dashboard': dashboardConfig,
};

/**
 * Returns the Sidekick page config for a given pathname.
 * Tries an exact match first, then a prefix match (e.g. /dashboard/:id),
 * then falls back to the default config.
 *
 * @param {string} pathname - current window.location.pathname
 * @returns {{ widgets: string[] }}
 */
export const getSidekickConfig = (pathname) => {
  if (PAGE_CONFIGS[pathname]) return PAGE_CONFIGS[pathname];
  const match = Object.keys(PAGE_CONFIGS).find((p) =>
    pathname.startsWith(`${p}/`),
  );
  return match ? PAGE_CONFIGS[match] : defaultConfig;
};
