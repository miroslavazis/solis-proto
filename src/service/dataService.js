/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Raw mock datasets representing ALM (Asset Lifecycle Management) data.
 *
 * Each dataset includes a `_meta` field that hints at the data's semantic
 * structure. `analyzeShape()` reads this to determine the best visualization.
 */
const RAW_DATASETS = {
  'work-orders': {
    id: 'work-orders',
    title: 'Open Work Orders',
    _meta: { kind: 'records' },
    headers: [
      { key: 'id', header: 'Work Order' },
      { key: 'asset', header: 'Asset' },
      { key: 'priority', header: 'Priority' },
      { key: 'status', header: 'Status' },
      { key: 'dueDate', header: 'Due Date' },
    ],
    rows: [
      {
        id: 'WO-1041',
        asset: 'Conveyor Belt A',
        priority: 'Critical',
        status: 'In Progress',
        dueDate: '2026-03-12',
      },
      {
        id: 'WO-1038',
        asset: 'Hydraulic Press 3',
        priority: 'High',
        status: 'Open',
        dueDate: '2026-03-13',
      },
      {
        id: 'WO-1035',
        asset: 'HVAC Unit 2',
        priority: 'Medium',
        status: 'Open',
        dueDate: '2026-03-14',
      },
      {
        id: 'WO-1031',
        asset: 'Air Compressor',
        priority: 'High',
        status: 'Pending Parts',
        dueDate: '2026-03-15',
      },
      {
        id: 'WO-1028',
        asset: 'Pump Station B',
        priority: 'Low',
        status: 'Open',
        dueDate: '2026-03-18',
      },
    ],
  },

  'incidents-by-type': {
    id: 'incidents-by-type',
    title: 'Incidents by Type',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Mechanical', value: 14 },
      { group: 'Electrical', value: 9 },
      { group: 'Software', value: 6 },
      { group: 'Environmental', value: 4 },
      { group: 'Operator Error', value: 3 },
    ],
  },

  'asset-health': {
    id: 'asset-health',
    title: 'Asset Health Score (7 days)',
    _meta: { timeField: 'key', valueField: 'value' },
    chartData: [
      { group: 'Health Score', key: 'Mar 5', value: 82 },
      { group: 'Health Score', key: 'Mar 6', value: 78 },
      { group: 'Health Score', key: 'Mar 7', value: 75 },
      { group: 'Health Score', key: 'Mar 8', value: 71 },
      { group: 'Health Score', key: 'Mar 9', value: 74 },
      { group: 'Health Score', key: 'Mar 10', value: 69 },
      { group: 'Health Score', key: 'Mar 11', value: 72 },
    ],
  },

  'kpi-summary': {
    id: 'kpi-summary',
    title: 'Operational KPIs',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Operational KPIs',
      items: [
        { label: 'MTTR', value: '4.2h', totalLabel: 'Target', total: '< 6h' },
        { label: 'Uptime', value: '98.3%', totalLabel: 'SLA', total: '99%' },
        {
          label: 'Open Incidents',
          value: 11,
          totalLabel: 'Critical',
          total: 3,
        },
        {
          label: 'Resolved Today',
          value: 7,
          totalLabel: 'Yesterday',
          total: 5,
        },
      ],
    },
  },
};

/**
 * Inspects `_meta` to choose the most appropriate visualization type.
 *
 * Precedence:
 *  1. kind === 'kpi'       → metrics tiles
 *  2. timeField present    → line chart
 *  3. categoryField + ≤10 items → bar chart
 *  4. everything else      → sortable table
 *
 * @param {object} dataset - A raw dataset entry from RAW_DATASETS
 * @returns {'table'|'bar'|'line'|'metrics'}
 */
const analyzeShape = (dataset) => {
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
  const raw = RAW_DATASETS[datasetId];
  if (!raw) return null;

  const { _meta, ...rest } = raw;
  return {
    ...rest,
    vizType: analyzeShape(raw),
  };
};

export default { getDataset };
