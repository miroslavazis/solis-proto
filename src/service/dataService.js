/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { REGISTRY, listDatasets as _listDatasets } from './datasets/index.js';

/**
 * Inspects `_meta` to choose the most appropriate visualization type.
 *
 * Precedence:
 *  1. kind === 'kpi'             → metrics tiles
 *  2. timeField present          → line chart
 *  3. categoryField + ≤10 items  → bar chart
 *  4. everything else            → sortable table
 *
 * @param {object} dataset
 * @returns {'table'|'bar'|'line'|'metrics'}
 */
export const analyzeShape = (dataset) => {
  const { _meta } = dataset;
  if (!_meta) return 'table';
  if (_meta.kind === 'kpi') return 'metrics';
  if (_meta.timeField) return 'line';
  if (_meta.categoryField && dataset.chartData?.length <= 10) return 'bar';
  return 'table';
};

/**
 * Returns a normalized dataset with a `vizType` field determined by
 * `analyzeShape()`. Returns `null` if the dataset ID is unknown.
 *
 * @param {string} datasetId
 * @returns {Promise<object|null>}
 */
export const getDataset = async (datasetId) => {
  const raw = REGISTRY[datasetId];
  if (!raw) return null;

  const { _meta, ...rest } = raw;
  return { ...rest, vizType: analyzeShape(raw) };
};

/**
 * Returns all registered datasets (without vizType resolution).
 * Used by analyzeService to auto-build the dataset catalog for Claude.
 *
 * @returns {object[]}
 */
export const listDatasets = _listDatasets;

export default { getDataset, listDatasets };
