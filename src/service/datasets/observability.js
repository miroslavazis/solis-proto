/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * App Observability domain datasets — sourced from IBM Concert application
 * inventory for the Breakaway cycling platform.
 */

// ─── Dataset definitions ──────────────────────────────────────────────────────

export const datasets = [
  // ── Application inventory ──────────────────────────────────────────────────

  {
    id: 'app-inventory',
    title: 'Application Inventory',
    domain: 'observability',
    _meta: { kind: 'records' },
    headers: [
      { key: 'name', header: 'Application' },
      { key: 'riskScore', header: 'Risk Score' },
      { key: 'criticality', header: 'Criticality' },
      { key: 'totalCves', header: 'CVEs' },
      { key: 'exposure', header: 'Exposure' },
      { key: 'ownerTeam', header: 'Owner Team' },
      { key: 'inventoryStatus', header: 'Status' },
    ],
    rows: [
      { id: 'user-social',              name: 'User & Social',              riskScore: 9.7, criticality: 'Critical',  totalCves: 34, exposure: 'Public',  ownerTeam: 'platform-core',    inventoryStatus: 'unchanged' },
      { id: 'activity-store',           name: 'Activity Store',             riskScore: 9.4, criticality: 'Critical',  totalCves: 37, exposure: 'Private', ownerTeam: 'data-engineering', inventoryStatus: 'updated'   },
      { id: 'api-gateway',              name: 'API Gateway',                riskScore: 9.2, criticality: 'Critical',  totalCves: 25, exposure: 'Public',  ownerTeam: 'platform-core',    inventoryStatus: 'unchanged' },
      { id: 'analytics-pipeline',       name: 'Analytics Pipeline',         riskScore: 9.1, criticality: 'High',      totalCves: 37, exposure: 'Private', ownerTeam: 'data-engineering', inventoryStatus: 'updated'   },
      { id: 'live-location-broker',     name: 'Live Location Broker',       riskScore: 9.0, criticality: 'Critical',  totalCves: 27, exposure: 'Public',  ownerTeam: 'platform-core',    inventoryStatus: 'unchanged' },
      { id: 'live-ride-service',        name: 'Live Ride Service',          riskScore: 8.8, criticality: 'Critical',  totalCves: 33, exposure: 'Public',  ownerTeam: 'ride-experience',  inventoryStatus: 'unchanged' },
      { id: 'lakehouse-ingest',         name: 'Lakehouse Ingest Pipeline',  riskScore: 8.6, criticality: 'Critical',  totalCves: 33, exposure: 'Private', ownerTeam: 'data-engineering', inventoryStatus: 'new'       },
      { id: 'feature-store',            name: 'Feature Store Service',      riskScore: 7.8, criticality: 'High',      totalCves: 25, exposure: 'Private', ownerTeam: 'data-engineering', inventoryStatus: 'new'       },
      { id: 'coaching-engine',          name: 'Coaching Engine',            riskScore: 7.6, criticality: 'High',      totalCves: 26, exposure: 'Private', ownerTeam: 'ride-experience',  inventoryStatus: 'updated'   },
      { id: 'route-event-service',      name: 'Route & Event Service',      riskScore: 7.4, criticality: 'High',      totalCves: 22, exposure: 'Public',  ownerTeam: 'ride-experience',  inventoryStatus: 'unchanged' },
      { id: 'media-service',            name: 'Media Service',              riskScore: 7.2, criticality: 'Moderate',  totalCves: 24, exposure: 'Public',  ownerTeam: 'platform-core',    inventoryStatus: 'unchanged' },
      { id: 'notification-service',     name: 'Notification Service',       riskScore: 6.8, criticality: 'Moderate',  totalCves: 21, exposure: 'Public',  ownerTeam: 'platform-core',    inventoryStatus: 'unchanged' },
      { id: 'bike-configurator',        name: 'Bike Configurator',          riskScore: 5.3, criticality: 'Moderate',  totalCves: 24, exposure: 'Public',  ownerTeam: 'manufacturing',    inventoryStatus: 'unchanged' },
      { id: 'dealer-portal',            name: 'Dealer Portal',              riskScore: 4.9, criticality: 'Moderate',  totalCves: 26, exposure: 'Private', ownerTeam: 'manufacturing',    inventoryStatus: 'unchanged' },
    ],
  },

  // ── CVE breakdown ──────────────────────────────────────────────────────────

  {
    id: 'cve-by-severity',
    title: 'CVEs by Severity',
    domain: 'observability',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Critical', value: 106 },
      { group: 'High',     value: 166 },
      { group: 'Medium',   value: 112 },
      { group: 'Low',      value: 10  },
    ],
  },

  {
    id: 'apps-by-criticality',
    title: 'Applications by Criticality',
    domain: 'observability',
    _meta: { categoryField: 'group', valueField: 'value' },
    chartData: [
      { group: 'Critical', value: 7 },
      { group: 'High',     value: 4 },
      { group: 'Moderate', value: 3 },
    ],
  },

  // ── Security KPIs ──────────────────────────────────────────────────────────

  {
    id: 'app-security-kpis',
    title: 'Application Security KPIs',
    domain: 'observability',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Application Security KPIs',
      items: [
        { label: 'Total Applications', value: 14,    totalLabel: 'New',      total: 2    },
        { label: 'Critical Risk',      value: 7,     totalLabel: 'Updated',  total: 3    },
        { label: 'Total CVEs',         value: 394,   totalLabel: 'Critical', total: 106  },
        { label: 'Avg Risk Score',     value: '7.9', totalLabel: 'Max',      total: '9.7'},
      ],
    },
  },
];

// ─── Fallback workspace configs per noun ──────────────────────────────────────

export const FALLBACK_CONFIGS = {
  Application: [
    { datasetId: 'app-inventory',      title: 'Application Inventory' },
    { datasetId: 'app-security-kpis',  title: 'Security KPIs'         },
    { datasetId: 'cve-by-severity',    title: 'CVEs by Severity'      },
    { datasetId: 'apps-by-criticality',title: 'By Criticality'        },
  ],
  Service: [
    { datasetId: 'app-inventory',      title: 'Application Inventory' },
    { datasetId: 'app-security-kpis',  title: 'Security KPIs'         },
    { datasetId: 'cve-by-severity',    title: 'CVEs by Severity'      },
    { datasetId: 'apps-by-criticality',title: 'By Criticality'        },
  ],
};
