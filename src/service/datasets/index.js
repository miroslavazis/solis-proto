/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Dataset registry hub.
 *
 * To add a new domain:
 *   1. Create src/service/datasets/<domain>.js exporting `datasets` and `FALLBACK_CONFIGS`
 *   2. Import and spread them below — nothing else needs to change
 */

import { datasets as almDatasets, FALLBACK_CONFIGS as almFallbacks } from './alm.js';
import { datasets as obsDatasets, FALLBACK_CONFIGS as obsFallbacks } from './observability.js';
import { datasets as secDatasets, FALLBACK_CONFIGS as secFallbacks } from './data-security.js';

const allDatasets = [...almDatasets, ...obsDatasets, ...secDatasets];

export const REGISTRY = Object.fromEntries(allDatasets.map((ds) => [ds.id, ds]));

export const listDatasets = () => Object.values(REGISTRY);

export const FALLBACK_CONFIGS = Object.assign({}, almFallbacks, obsFallbacks, secFallbacks);
