/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Data Security domain datasets — sourced from IBM Guardium for the
 * Breakaway cycling platform.
 */

// ─── Dataset definitions ──────────────────────────────────────────────────────

export const datasets = [
  // ── Risk Events ──────────────────────────────────────────────────────────────

  {
    id: 'guardium-risk-events',
    title: 'Risk Events',
    domain: 'data-security',
    _meta: { kind: 'records' },
    headers: [
      { key: 'event_id',        header: 'Event ID'      },
      { key: 'event_date',      header: 'Date'          },
      { key: 'datasource_name', header: 'Data Source'   },
      { key: 'risk_type',       header: 'Risk Type'     },
      { key: 'severity',        header: 'Severity'      },
      { key: 'risk_score',      header: 'Risk Score'    },
      { key: 'status',          header: 'Status'        },
      { key: 'user_name',       header: 'User'          },
      { key: 'object_name',     header: 'Object'        },
      { key: 'description',     header: 'Description'   },
    ],
    rows: [
      { id: 'RE-2026-0001', event_id: 'RE-2026-0001', event_date: '2026-03-14', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Sensitive data exposure',       severity: 'High',   risk_score: 91, status: 'Open',         user_name: 'svc-growth-analytics',  object_name: 'user_ride_enriched',          description: 'Service account queried 8.7M rows containing precise ride traces and rider identifiers outside approved workflows.' },
      { id: 'RE-2026-0002', event_id: 'RE-2026-0002', event_date: '2026-03-13', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Sensitive data discovery',      severity: 'High',   risk_score: 88, status: 'Open',         user_name: 'system',                object_name: 'daily_location_patterns',     description: 'Derived columns indicate likely rider home or work location.' },
      { id: 'RE-2026-0003', event_id: 'RE-2026-0003', event_date: '2026-03-12', datasource_name: 'wxd-breakaway-timeseries',    risk_type: 'Retention noncompliance',       severity: 'Medium', risk_score: 76, status: 'Open',         user_name: 'system',                object_name: 'gps_points_raw',              description: 'Raw ride telemetry older than 365 days remains queryable; policy limit is 180 days.' },
      { id: 'RE-2026-0004', event_id: 'RE-2026-0004', event_date: '2026-03-12', datasource_name: 'wxd-breakaway-userdb',        risk_type: 'Excessive rights',              severity: 'Medium', risk_score: 73, status: 'Open',         user_name: 'analyst-retention-02',  object_name: 'follow_edges',                description: 'Analyst role accessed friend/follow graph tables outside approved reporting scope.' },
      { id: 'RE-2026-0005', event_id: 'RE-2026-0005', event_date: '2026-03-12', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Missing classification',        severity: 'Medium', risk_score: 71, status: 'Open',         user_name: 'system',                object_name: 'daily_features',              description: 'Feature-store tables contain physiological performance attributes without sensitive-data tags.' },
      { id: 'RE-2026-0006', event_id: 'RE-2026-0006', event_date: '2026-03-11', datasource_name: 'wxd-breakaway-s3-iceberg',   risk_type: 'Shadow data copy',              severity: 'High',   risk_score: 89, status: 'Open',         user_name: 'jlee',                  object_name: 'retention_model_input_20260311', description: 'Curated rider dataset materialized into a personal development bucket outside the governed catalog.' },
      { id: 'RE-2026-0007', event_id: 'RE-2026-0007', event_date: '2026-03-11', datasource_name: 'wxd-breakaway-userdb',        risk_type: 'Sensitive data discovery',      severity: 'Medium', risk_score: 68, status: 'Open',         user_name: 'system',                object_name: 'provider_links',              description: 'Persistent external identifiers discovered in broadly accessible identity linkage tables.' },
      { id: 'RE-2026-0008', event_id: 'RE-2026-0008', event_date: '2026-03-11', datasource_name: 'wxd-breakaway-media',         risk_type: 'Sensitive data exposure',       severity: 'Medium', risk_score: 74, status: 'Open',         user_name: 'system',                object_name: 'ride_photo_exif',             description: 'Photo metadata table includes EXIF latitude/longitude, capture timestamp, and device fingerprint.' },
      { id: 'RE-2026-0009', event_id: 'RE-2026-0009', event_date: '2026-03-10', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Potential exfiltration',        severity: 'High',   risk_score: 94, status: 'Investigating', user_name: 'contractor-bi-07',      object_name: 'rider_profile_enriched',      description: 'Contractor account exported 42 GB of user-level rider data, 19x above peer baseline, during off-hours.' },
      { id: 'RE-2026-0010', event_id: 'RE-2026-0010', event_date: '2026-03-10', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Policy violation',              severity: 'Medium', risk_score: 79, status: 'Open',         user_name: 'svc-bi-reporting',      object_name: 'gps_points_raw',              description: 'BI workload queried raw telemetry table directly instead of governed masked view.' },
      { id: 'RE-2026-0011', event_id: 'RE-2026-0011', event_date: '2026-03-09', datasource_name: 'wxd-breakaway-redis',         risk_type: 'Sensitive data overexposure',   severity: 'Medium', risk_score: 70, status: 'Open',         user_name: 'system',                object_name: 'ride:location:*',             description: 'Real-time cache entries store full rider profile fragments alongside location data.' },
      { id: 'RE-2026-0012', event_id: 'RE-2026-0012', event_date: '2026-03-09', datasource_name: 'wxd-breakaway-userdb',        risk_type: 'Retention noncompliance',       severity: 'High',   risk_score: 86, status: 'Open',         user_name: 'system',                object_name: 'users',                       description: 'Users marked deleted continue to appear in analytics segments and feature-store outputs after purge SLA.' },
      { id: 'RE-2026-0013', event_id: 'RE-2026-0013', event_date: '2026-03-09', datasource_name: 'wxd-breakaway-gitdata',       risk_type: 'Sensitive secret exposure',     severity: 'High',   risk_score: 90, status: 'Open',         user_name: 'system',                object_name: 'commit_artifacts',            description: 'Repository history ingested into lakehouse contains an embedded object-storage access key.' },
      { id: 'RE-2026-0014', event_id: 'RE-2026-0014', event_date: '2026-03-08', datasource_name: 'wxd-breakaway-kafka',         risk_type: 'Administrative action',         severity: 'Medium', risk_score: 67, status: 'Closed',        user_name: 'platform-admin-03',     object_name: 'telemetry.gps.ingest',        description: 'ACL broadened temporarily on GPS ingest topic during incident response and later reverted.' },
      { id: 'RE-2026-0015', event_id: 'RE-2026-0015', event_date: '2026-03-08', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Residency policy violation',    severity: 'High',   risk_score: 87, status: 'Open',         user_name: 'svc-ml-experimentation', object_name: 'rider_profile_enriched_eu',  description: 'Experimentation workspace in US region accessed EU rider dataset without approved residency exception.' },
      { id: 'RE-2026-0016', event_id: 'RE-2026-0016', event_date: '2026-03-08', datasource_name: 'wxd-breakaway-s3-iceberg',   risk_type: 'Data movement risk',            severity: 'High',   risk_score: 85, status: 'Open',         user_name: 'svc-finance-ops',       object_name: 'premium_rider_refunds_20260308.csv', description: 'User extract written to a broad-access shared export bucket without encryption.' },
      { id: 'RE-2026-0017', event_id: 'RE-2026-0017', event_date: '2026-03-07', datasource_name: 'wxd-breakaway-prod-iceberg',  risk_type: 'Lineage / governance gap',      severity: 'Medium', risk_score: 72, status: 'Open',         user_name: 'system',                object_name: 'fatigue_risk_output',         description: 'Derived ML outputs reveal physical condition but lack policy tags aligned with source physiological data.' },
      { id: 'RE-2026-0018', event_id: 'RE-2026-0018', event_date: '2026-03-07', datasource_name: 'wxd-breakaway-userdb',        risk_type: 'Improper data placement',       severity: 'Medium', risk_score: 69, status: 'Open',         user_name: 'system',                object_name: 'charge_disputes',             description: 'Support export schema contains payment-linked identifiers outside the approved billing service boundary.' },
    ],
  },

  // ── Vulnerabilities ───────────────────────────────────────────────────────────

  {
    id: 'guardium-vulnerabilities',
    title: 'Vulnerabilities',
    domain: 'data-security',
    _meta: { kind: 'records' },
    headers: [
      { key: 'finding_id',      header: 'Finding ID'    },
      { key: 'scan_date',       header: 'Scan Date'     },
      { key: 'datasource_name', header: 'Data Source'   },
      { key: 'test_name',       header: 'Test'          },
      { key: 'category',        header: 'Category'      },
      { key: 'severity',        header: 'Severity'      },
      { key: 'cvss',            header: 'CVSS'          },
      { key: 'status',          header: 'Status'        },
      { key: 'affected_object', header: 'Affected Object' },
      { key: 'recommendation',  header: 'Recommendation' },
    ],
    rows: [
      { id: 'VA-2026-0001', finding_id: 'VA-2026-0001', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-userdb',        test_name: 'Excessive PUBLIC privileges',               category: 'Authorization',      severity: 'High',   cvss: 8.2, status: 'Open', affected_object: 'public provider_links',                   recommendation: 'Revoke PUBLIC access, review inherited default privileges, and re-scan.' },
      { id: 'VA-2026-0002', finding_id: 'VA-2026-0002', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-userdb',        test_name: 'Logging collector not fully configured',   category: 'Auditing',           severity: 'Medium', cvss: 5.3, status: 'Open', affected_object: 'postgresql.conf',                         recommendation: 'Enable connection logging and forward database audit logs to the monitoring platform.' },
      { id: 'VA-2026-0003', finding_id: 'VA-2026-0003', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-timeseries',    test_name: 'Unsupported extension privileges',          category: 'Configuration',      severity: 'Medium', cvss: 6.1, status: 'Open', affected_object: 'timescaledb extension',                   recommendation: 'Restrict create privileges to administrative role only.' },
      { id: 'VA-2026-0004', finding_id: 'VA-2026-0004', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-timeseries',    test_name: 'TLS version not enforced',                 category: 'Encryption',         severity: 'High',   cvss: 7.4, status: 'Open', affected_object: 'pg_hba.conf',                             recommendation: 'Require SSL/TLS for all client connections and retire plaintext exceptions.' },
      { id: 'VA-2026-0005', finding_id: 'VA-2026-0005', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-redis',         test_name: 'Protected mode disabled',                  category: 'Network Security',   severity: 'High',   cvss: 8.8, status: 'Open', affected_object: 'redis.conf',                              recommendation: 'Enable protected mode, restrict bind addresses, and enforce network policy.' },
      { id: 'VA-2026-0006', finding_id: 'VA-2026-0006', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-redis',         test_name: 'AUTH / ACL hardening incomplete',          category: 'Authentication',     severity: 'High',   cvss: 8.0, status: 'Open', affected_object: 'default user',                            recommendation: 'Disable default user, migrate clients to named ACL users, rotate secrets.' },
      { id: 'VA-2026-0007', finding_id: 'VA-2026-0007', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-kafka',         test_name: 'Anonymous access not fully disabled',      category: 'Authentication',     severity: 'High',   cvss: 8.1, status: 'Open', affected_object: 'broker listener INTERNAL_PLAINTEXT',      recommendation: 'Disable anonymous/internal plaintext listener and require mTLS or SASL for all clients.' },
      { id: 'VA-2026-0008', finding_id: 'VA-2026-0008', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-kafka',         test_name: 'Broker logs not centrally retained',       category: 'Auditing',           severity: 'Medium', cvss: 5.6, status: 'Open', affected_object: 'server.properties',                       recommendation: 'Forward broker and ACL change logs to centralized retention platform.' },
      { id: 'VA-2026-0009', finding_id: 'VA-2026-0009', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-s3-iceberg',   test_name: 'Bucket versioning and retention incomplete', category: 'Data Protection',    severity: 'Medium', cvss: 5.9, status: 'Open', affected_object: 'bucket breakaway-shared-exports',         recommendation: 'Enable versioning, retention controls, and immutable logging for export bucket.' },
      { id: 'VA-2026-0010', finding_id: 'VA-2026-0010', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-s3-iceberg',   test_name: 'Server-side encryption not enforced',      category: 'Encryption',         severity: 'High',   cvss: 7.8, status: 'Open', affected_object: 'bucket breakaway-analytics-dev',          recommendation: 'Require SSE-KMS in bucket policy and audit existing objects for encryption state.' },
      { id: 'VA-2026-0011', finding_id: 'VA-2026-0011', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-prod-iceberg',  test_name: 'Catalog-level access controls too broad',  category: 'Authorization',      severity: 'High',   cvss: 8.4, status: 'Open', affected_object: 'catalog iceberg_prod',                    recommendation: 'Implement fine-grained catalog/schema authorization and separate raw from curated access.' },
      { id: 'VA-2026-0012', finding_id: 'VA-2026-0012', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-prod-iceberg',  test_name: 'Query event logs missing user agent details', category: 'Auditing',          severity: 'Low',    cvss: 3.9, status: 'Open', affected_object: 'event-listener.properties',               recommendation: 'Expand event listener fields for better investigation context.' },
      { id: 'VA-2026-0013', finding_id: 'VA-2026-0013', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-gitdata',       test_name: 'Secrets in repository history',            category: 'Credential Exposure', severity: 'High',  cvss: 9.0, status: 'Open', affected_object: 'repo breakaway-platform / commit 74baf2e', recommendation: 'Rotate secret, remove from active configs, and enforce pre-commit secret scanning.' },
      { id: 'VA-2026-0014', finding_id: 'VA-2026-0014', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-media',         test_name: 'Public access block incomplete',           category: 'Network Security',   severity: 'High',   cvss: 8.6, status: 'Open', affected_object: 'bucket breakaway-media-prod',             recommendation: 'Remove public ACLs, enforce bucket owner controls, and invalidate any public URLs.' },
      { id: 'VA-2026-0015', finding_id: 'VA-2026-0015', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-media',         test_name: 'Access logging disabled',                  category: 'Auditing',           severity: 'Medium', cvss: 5.0, status: 'Open', affected_object: 'bucket breakaway-media-prod',             recommendation: 'Enable access logging to a separate log bucket with retention control.' },
      { id: 'VA-2026-0016', finding_id: 'VA-2026-0016', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-userdb',        test_name: 'Password policy not aligned to baseline',  category: 'Authentication',     severity: 'Medium', cvss: 6.0, status: 'Open', affected_object: 'role support_export',                     recommendation: 'Move to managed secret rotation and time-bound credentials.' },
      { id: 'VA-2026-0017', finding_id: 'VA-2026-0017', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-prod-iceberg',  test_name: 'Coordinator and worker patch levels inconsistent', category: 'Patch Management', severity: 'Medium', cvss: 6.4, status: 'Open', affected_object: 'cluster trino-prod',                 recommendation: 'Patch drifted node and validate connector compatibility.' },
      { id: 'VA-2026-0018', finding_id: 'VA-2026-0018', scan_date: '2026-03-14', datasource_name: 'wxd-breakaway-kafka',         test_name: 'Schema registry allows weak TLS cipher suites', category: 'Encryption',      severity: 'Medium', cvss: 6.7, status: 'Open', affected_object: 'schema-registry listener :8081',          recommendation: 'Disable weak ciphers and upgrade dependent client.' },
    ],
  },
  // ── Vulnerabilities KPI ───────────────────────────────────────────────────────

  {
    id: 'guardium-vulnerabilities-kpi',
    title: 'Vulnerabilities',
    domain: 'data-security',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Vulnerability summary',
      items: [
        { label: 'Total Findings',  value: 18,  totalLabel: 'Open',      total: 18  },
        { label: 'High Severity',   value: 9,   totalLabel: 'of total',  total: 18  },
        { label: 'Highest CVSS',    value: 9.0, totalLabel: 'Max score', total: 10  },
      ],
    },
  },

  // ── Risk Events KPI ───────────────────────────────────────────────────────────

  {
    id: 'guardium-risk-events-kpi',
    title: 'Risk Events',
    domain: 'data-security',
    _meta: { kind: 'kpi' },
    metrics: {
      ariaLabel: 'Risk event summary',
      items: [
        { label: 'Total Events',       value: 18, totalLabel: 'Active',    total: 17  },
        { label: 'High Severity',      value: 8,  totalLabel: 'of total',  total: 18  },
        { label: 'Highest Risk Score', value: 94, totalLabel: 'Max score', total: 100 },
      ],
    },
  },
];

// ─── Fallback workspace configs per noun ──────────────────────────────────────

export const FALLBACK_CONFIGS = {
  Vulnerability: [
    { datasetId: 'guardium-vulnerabilities', title: 'Vulnerabilities'  },
    { datasetId: 'guardium-risk-events',     title: 'Risk Events'      },
  ],
  'Risk Event': [
    { datasetId: 'guardium-risk-events',     title: 'Risk Events'      },
    { datasetId: 'guardium-vulnerabilities', title: 'Vulnerabilities'  },
  ],
  'Data Store': [
    { datasetId: 'guardium-vulnerabilities', title: 'Vulnerabilities'  },
    { datasetId: 'guardium-risk-events',     title: 'Risk Events'      },
  ],
};
