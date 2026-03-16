/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * ALM (Asset Lifecycle Management) domain datasets.
 *
 * Table rows are derived live from the ALM mock data arrays in almHandlers.js
 * so they stay in sync with the fake REST backend.
 */

import {
  assets,
  technicians,
  parts,
  workOrders,
  inventory,
  suppliers,
  locMap,
  assetMap,
} from '../almHandlers.js';

// ─── Derived table rows ───────────────────────────────────────────────────────

const assetRows = assets.map((a) => ({
  id: a.asset_id,
  name: a.asset_name,
  status: a.status,
  site: locMap[a.location_id]?.location_name ?? a.location_id,
  criticality: a.criticality,
}));

const workOrderRows = workOrders.map((wo) => ({
  id: wo.work_order_id,
  asset: assetMap[wo.asset_id]?.asset_name ?? wo.asset_id,
  priority: wo.priority,
  status: wo.status,
  dueDate: wo.scheduled_date,
}));

const openWOsPerTech = workOrders
  .filter((wo) => wo.status !== 'Closed' && wo.status !== 'Will Not Fix')
  .reduce((acc, wo) => {
    acc[wo.technician_id] = (acc[wo.technician_id] ?? 0) + 1;
    return acc;
  }, {});

const technicianRows = technicians.map((t) => ({
  id: t.technician_id,
  name: t.technician_name,
  site: locMap[t.home_location_id]?.location_name ?? t.home_location_id,
  specialty: t.primary_skill,
  assigned: openWOsPerTech[t.technician_id] ?? 0,
}));

const stockPerPart = inventory.reduce((acc, inv) => {
  acc[inv.part_id] = (acc[inv.part_id] ?? 0) + inv.on_hand_qty;
  return acc;
}, {});

const supplierMap = Object.fromEntries(suppliers.map((s) => [s.supplier_id, s]));

const partsRows = parts.map((p) => ({
  id: p.part_id,
  name: p.part_name,
  supplier: supplierMap[p.supplier_id]?.supplier_name ?? p.supplier_id,
  stock: stockPerPart[p.part_id] ?? 0,
  reorderPoint: p.reorder_point,
}));

// ─── Dataset definitions ──────────────────────────────────────────────────────

export const datasets = [
  {
    id: 'work-orders',
    title: 'Work Orders',
    domain: 'alm',
    _meta: { kind: 'records' },
    headers: [
      { key: 'id', header: 'Work Order' },
      { key: 'asset', header: 'Asset' },
      { key: 'priority', header: 'Priority' },
      { key: 'status', header: 'Status' },
      { key: 'dueDate', header: 'Scheduled' },
    ],
    rows: workOrderRows,
  },

  {
    id: 'incidents-by-type',
    title: 'Incidents by Type',
    domain: 'alm',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Mechanical', value: 14 },
      { group: 'Electrical', value: 9 },
      { group: 'Software', value: 6 },
      { group: 'Environmental', value: 4 },
      { group: 'Operator Error', value: 3 },
    ],
  },

  {
    id: 'asset-health',
    title: 'Asset Health Score (7 days)',
    domain: 'alm',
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

  {
    id: 'kpi-summary',
    title: 'Operational KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Operational KPIs',
      items: [
        { label: 'MTTR', value: '4.2h', totalLabel: 'Target', total: '< 6h' },
        { label: 'Uptime', value: '98.3%', totalLabel: 'SLA', total: '99%' },
        { label: 'Open Incidents', value: 11, totalLabel: 'Critical', total: 3 },
        { label: 'Resolved Today', value: 7, totalLabel: 'Yesterday', total: 5 },
      ],
    },
  },

  // ── Asset ──────────────────────────────────────────────────────────────────

  {
    id: 'asset-list',
    title: 'Assets',
    domain: 'alm',
    _meta: { kind: 'records' },
    headers: [
      { key: 'id', header: 'Asset ID' },
      { key: 'name', header: 'Name' },
      { key: 'status', header: 'Status' },
      { key: 'site', header: 'Site' },
      { key: 'criticality', header: 'Criticality' },
    ],
    rows: assetRows,
  },

  {
    id: 'assets-by-status',
    title: 'Assets by Status',
    domain: 'alm',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Operational', value: 38 },
      { group: 'Maintenance', value: 7 },
      { group: 'Offline', value: 3 },
      { group: 'Decommissioned', value: 2 },
    ],
  },

  {
    id: 'asset-kpis',
    title: 'Asset KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Asset KPIs',
      items: [
        { label: 'Fleet Uptime', value: '96.2%', totalLabel: 'Target', total: '98%' },
        { label: 'MTTR', value: '3.8h', totalLabel: 'Target', total: '< 5h' },
        { label: 'In Maintenance', value: 7, totalLabel: 'Critical', total: 2 },
        { label: 'Health Score', value: '72/100', totalLabel: 'Last Week', total: '75/100' },
      ],
    },
  },

  // ── Work Order ─────────────────────────────────────────────────────────────

  {
    id: 'work-orders-by-priority',
    title: 'Work Orders by Priority',
    domain: 'alm',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Critical', value: 4 },
      { group: 'High', value: 11 },
      { group: 'Medium', value: 9 },
      { group: 'Low', value: 11 },
    ],
  },

  {
    id: 'work-order-kpis',
    title: 'Work Order KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Work Order KPIs',
      items: [
        { label: 'Open', value: 35, totalLabel: 'Overdue', total: 6 },
        { label: 'Avg Resolution', value: '2.1d', totalLabel: 'Target', total: '< 3d' },
        { label: 'Completed Today', value: 4, totalLabel: 'Yesterday', total: 3 },
        { label: 'Pending Parts', value: 8, totalLabel: 'Critical', total: 2 },
      ],
    },
  },

  // ── Incident ───────────────────────────────────────────────────────────────

  {
    id: 'incident-trend',
    title: 'Incidents (30 days)',
    domain: 'alm',
    _meta: { timeField: 'key', valueField: 'value' },
    chartData: [
      { group: 'Incidents', key: 'Feb 14', value: 3 },
      { group: 'Incidents', key: 'Feb 21', value: 5 },
      { group: 'Incidents', key: 'Feb 28', value: 4 },
      { group: 'Incidents', key: 'Mar 7', value: 7 },
      { group: 'Incidents', key: 'Mar 14', value: 6 },
    ],
  },

  {
    id: 'incident-kpis',
    title: 'Incident KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Incident KPIs',
      items: [
        { label: 'Open', value: 11, totalLabel: 'Critical', total: 3 },
        { label: 'MTTR', value: '4.2h', totalLabel: 'Target', total: '< 6h' },
        { label: 'Resolved Today', value: 7, totalLabel: 'Yesterday', total: 5 },
        { label: 'Recurring', value: 4, totalLabel: 'Last Month', total: 6 },
      ],
    },
  },

  // ── Technician ─────────────────────────────────────────────────────────────

  {
    id: 'technician-list',
    title: 'Technicians',
    domain: 'alm',
    _meta: { kind: 'records' },
    headers: [
      { key: 'id', header: 'ID' },
      { key: 'name', header: 'Name' },
      { key: 'site', header: 'Site' },
      { key: 'specialty', header: 'Specialty' },
      { key: 'assigned', header: 'Open WOs' },
    ],
    rows: technicianRows,
  },

  {
    id: 'technician-kpis',
    title: 'Technician KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Technician KPIs',
      items: [
        { label: 'Active Staff', value: 11, totalLabel: 'Capacity', total: 12 },
        { label: 'Utilization', value: '78%', totalLabel: 'Target', total: '80%' },
        { label: 'Avg Open WOs', value: 2.4, totalLabel: 'Max', total: 5 },
        { label: 'Avg Response', value: '1.2h', totalLabel: 'SLA', total: '2h' },
      ],
    },
  },

  // ── Parts / Inventory ──────────────────────────────────────────────────────

  {
    id: 'parts-list',
    title: 'Parts Catalog',
    domain: 'alm',
    _meta: { kind: 'records' },
    headers: [
      { key: 'id', header: 'Part ID' },
      { key: 'name', header: 'Name' },
      { key: 'supplier', header: 'Supplier' },
      { key: 'stock', header: 'On Hand' },
      { key: 'reorderPoint', header: 'Reorder At' },
    ],
    rows: partsRows,
  },

  {
    id: 'low-stock-parts',
    title: 'Parts Below Reorder Point',
    domain: 'alm',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'RTD Temperature Probe', value: 0 },
      { group: 'Cutter Blade Cartridge', value: -2 },
      { group: 'Autoclave Door Seal', value: -1 },
    ],
  },

  {
    id: 'inventory-kpis',
    title: 'Inventory KPIs',
    domain: 'alm',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Inventory KPIs',
      items: [
        { label: 'Total SKUs', value: 47, totalLabel: 'Sites', total: 3 },
        { label: 'Low Stock', value: 3, totalLabel: 'Critical', total: 1 },
        { label: 'On Order', value: 12, totalLabel: 'Overdue', total: 1 },
        { label: 'Fill Rate', value: '94%', totalLabel: 'Target', total: '98%' },
      ],
    },
  },
];

// ─── Fallback workspace configs per noun ──────────────────────────────────────

export const FALLBACK_CONFIGS = {
  Asset: [
    { datasetId: 'asset-list', title: 'All Assets' },
    { datasetId: 'asset-health', title: 'Health Trend' },
    { datasetId: 'asset-kpis', title: 'Asset KPIs' },
    { datasetId: 'assets-by-status', title: 'Status Breakdown' },
  ],
  'Work Order': [
    { datasetId: 'work-orders', title: 'Open Work Orders' },
    { datasetId: 'work-orders-by-priority', title: 'By Priority' },
    { datasetId: 'work-order-kpis', title: 'Work Order KPIs' },
    { datasetId: 'asset-health', title: 'Asset Health Trend' },
  ],
  Incident: [
    { datasetId: 'incidents-by-type', title: 'Incidents by Type' },
    { datasetId: 'incident-trend', title: 'Trend (30 days)' },
    { datasetId: 'incident-kpis', title: 'Incident KPIs' },
    { datasetId: 'asset-kpis', title: 'Asset KPIs' },
  ],
  Technician: [
    { datasetId: 'technician-list', title: 'Technician Roster' },
    { datasetId: 'technician-kpis', title: 'Technician KPIs' },
    { datasetId: 'work-order-kpis', title: 'Work Order KPIs' },
    { datasetId: 'work-orders-by-priority', title: 'WOs by Priority' },
  ],
  Part: [
    { datasetId: 'parts-list', title: 'Parts Catalog' },
    { datasetId: 'low-stock-parts', title: 'Low Stock Alert' },
    { datasetId: 'inventory-kpis', title: 'Inventory KPIs' },
    { datasetId: 'work-order-kpis', title: 'Work Order KPIs' },
  ],
};
