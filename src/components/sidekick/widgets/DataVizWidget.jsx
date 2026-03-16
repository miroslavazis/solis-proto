/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect } from 'react';
import { InlineLoading, Pagination } from '@carbon/react';
import {
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableContainer,
  TableToolbar,
  TableToolbarContent,
  TableToolbarSearch,
} from '@carbon/react';

// ─── Bar chart renderer ───────────────────────────────────────────────────────
// Renders a horizontal bar chart — fits naturally in the narrow sidebar.

const BarChartRenderer = ({ dataset }) => {
  const { chartData } = dataset;
  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <ul className="cs--bar-chart" aria-label={dataset.title}>
      {chartData.map((d) => (
        <li key={d.group} className="cs--bar-chart__item">
          <span className="cs--bar-chart__key" title={d.group}>
            {d.group}
          </span>
          <div className="cs--bar-chart__track" aria-hidden="true">
            <div
              className="cs--bar-chart__fill"
              style={{ inlineSize: `${(d.value / maxValue) * 100}%` }}
            />
          </div>
          <span
            className="cs--bar-chart__val"
            aria-label={`${d.group}: ${d.value}`}
          >
            {d.value}
          </span>
        </li>
      ))}
    </ul>
  );
};

// ─── Line chart renderer ──────────────────────────────────────────────────────
// Renders an SVG polyline. Uses Carbon CSS custom properties for theme-aware
// colors so it responds correctly in both light and dark mode.

const LineChartRenderer = ({ dataset }) => {
  const { chartData } = dataset;
  const values = chartData.map((d) => d.value);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);
  const range = maxVal - minVal || 1;

  const W = 260;
  const H = 70;
  const PAD_X = 6;
  const PAD_Y = 8;

  const pts = chartData.map((d, i) => {
    const x = PAD_X + (i / (chartData.length - 1)) * (W - PAD_X * 2);
    const y = PAD_Y + (1 - (d.value - minVal) / range) * (H - PAD_Y * 2);
    return [x, y, d];
  });

  const pointsStr = pts.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <div className="cs--line-chart-wrapper">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="cs--line-chart"
        aria-hidden="true"
      >
        <polyline points={pointsStr} className="cs--line-chart__line" />
        {pts.map(([x, y, d]) => (
          <circle key={d.key} cx={x} cy={y} r="3" className="cs--line-chart__dot" />
        ))}
      </svg>
      <div className="cs--line-chart__x-labels" aria-hidden="true">
        {chartData.map((d) => (
          <span key={d.key}>{d.key}</span>
        ))}
      </div>
      <p className="sr-only" aria-label={dataset.title}>
        {chartData
          .map((d) => `${d.key}: ${d.value}`)
          .join(', ')}
      </p>
    </div>
  );
};

// ─── Metrics renderer ─────────────────────────────────────────────────────────
// Reuses the existing .cs--vuln-metrics grid from DataWidget — no new styles.

const MetricsRenderer = ({ dataset }) => {
  const { metrics } = dataset;
  return (
    <div
      className="cs--vuln-metrics cs--data-viz-metrics"
      role="group"
      aria-label={metrics.ariaLabel}
    >
      {metrics.items.map((metric) => (
        <div key={metric.label}>
          <p className="cs--vuln-metric__label">{metric.label}</p>
          <p className="cs--vuln-metric__value">
            <span aria-label={`${metric.value} ${metric.label}`}>
              {metric.value}
            </span>
          </p>
          <p className="cs--vuln-metric__total">
            {metric.totalLabel}: {metric.total}
          </p>
        </div>
      ))}
    </div>
  );
};

// ─── Table renderer ───────────────────────────────────────────────────────────
// Carbon DataTable with sortable column headers, optional toolbar search, and
// pagination scoped to the filtered+sorted result set.
//
// Sort strategy: all rows (filtered) are passed to <DataTable>; the render
// prop returns them already sorted, so we slice that set for pagination.
// This means sort and filter always operate on the full dataset, not just
// the current page.

const DataTableRenderer = ({ dataset, filterable = false }) => {
  const { headers, rows } = dataset;
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(30);
  const [filterText, setFilterText] = useState('');

  // Reset to page 1 whenever the filter changes.
  useEffect(() => { setPage(1); }, [filterText]);

  // Pre-filter rows before handing them to DataTable so sort + pagination
  // both operate on the narrowed result set.
  const filteredRows = filterText
    ? rows.filter((row) =>
        row.cells
          ? row.cells.some((cell) =>
              String(cell.value ?? '').toLowerCase().includes(filterText.toLowerCase())
            )
          : Object.values(row).some((v) =>
              String(v ?? '').toLowerCase().includes(filterText.toLowerCase())
            )
      )
    : rows;

  return (
    <div className="cs--data-viz-table">
      <DataTable rows={filteredRows} headers={headers} isSortable size="sm">
        {({
          rows: tableRows,   // filtered + sorted by Carbon
          headers: tableHeaders,
          getHeaderProps,
          getTableProps,
          getTableContainerProps,
        }) => {
          const start = (page - 1) * pageSize;
          const visibleRows = tableRows.slice(start, start + pageSize);

          return (
            <TableContainer {...getTableContainerProps()}>
              {filterable && (
                <TableToolbar>
                  <TableToolbarContent>
                    <TableToolbarSearch
                      placeholder="Filter rows…"
                      persistent
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                    />
                  </TableToolbarContent>
                </TableToolbar>
              )}
              <Table {...getTableProps()}>
                <TableHead>
                  <TableRow>
                    {tableHeaders.map((header) => (
                      <TableHeader
                        key={header.key}
                        {...getHeaderProps({ header })}
                      >
                        {header.header}
                      </TableHeader>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleRows.map((row) => (
                    <TableRow key={row.id}>
                      {row.cells.map((cell) => (
                        <TableCell key={cell.id}>{cell.value}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {tableRows.length > pageSize && (
                <Pagination
                  pageSizes={[30, 50]}
                  totalItems={tableRows.length}
                  page={page}
                  pageSize={pageSize}
                  onChange={({ page: p, pageSize: ps }) => {
                    setPage(p);
                    setPageSize(ps);
                  }}
                />
              )}
            </TableContainer>
          );
        }}
      </DataTable>
    </div>
  );
};

// ─── Renderer dispatch map ─────────────────────────────────────────────────────
// Only DataTableRenderer accepts filterable; other renderers ignore extra props.

const RENDERERS = {
  table: DataTableRenderer,
  bar: BarChartRenderer,
  line: LineChartRenderer,
  metrics: MetricsRenderer,
};

// ─── DataVizWidget ─────────────────────────────────────────────────────────────

/**
 * A Sidekick widget that fetches a dataset by ID and automatically selects
 * the best visualization (table, bar, line, or metrics) based on the dataset's
 * shape as determined by the backend service.
 *
 * Config shape: { title: string, datasetId: string, priority: number }
 *
 * @param {boolean} [filterable=false] - When true, renders a toolbar search bar
 *   above table-type datasets so rows can be filtered by any column value.
 */
export const DataVizWidget = ({ config, filterable = false }) => {
  const { title, datasetId } = config;
  const [dataset, setDataset] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/data/${datasetId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setDataset(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [datasetId]);

  const Renderer = dataset ? (RENDERERS[dataset.vizType] ?? DataTableRenderer) : null;

  return (
    <div className="cs--sidekick-widget cs--data-viz-widget">
      <div className="cs--sidekick-widget__header">
        <h3 className="cs--sidekick-widget__title">{title}</h3>
      </div>

      {error && (
        <p className="cs--data-viz-error">Failed to load data: {error}</p>
      )}

      {!dataset && !error && (
        <InlineLoading description="Loading data…" />
      )}

      {dataset && Renderer && <Renderer dataset={dataset} filterable={filterable} />}
    </div>
  );
};
