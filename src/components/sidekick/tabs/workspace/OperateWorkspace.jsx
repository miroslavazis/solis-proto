/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect } from 'react';
import {
  Grid,
  Column,
  DataTable,
  DataTableSkeleton,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Pagination,
  Tag,
} from '@carbon/react';
import { getWorkOrders } from '../../../../api/alm';

// ─── Stat cards ───────────────────────────────────────────────────────────────

const StatCard = ({ label, value }) => (
  <div className="cs--sidekick-widget">
    <p className="cs--operate-stat__label">{label}</p>
    <p className="cs--operate-stat__value">{value}</p>
    <p className="cs--operate-stat__label">work orders</p>
  </div>
);

// ─── Work orders table ────────────────────────────────────────────────────────

const HEADERS = [
  { key: 'id', header: 'ID' },
  { key: 'name', header: 'Name' },
  { key: 'status', header: 'Status' },
  { key: 'priority', header: 'Priority' },
  { key: 'technician', header: 'Technician' },
  { key: 'scheduled', header: 'Scheduled' },
];

const STATUS_TYPE = {
  Open: 'blue',
  'In Progress': 'cyan',
  Completed: 'green',
  Closed: 'green',
  Overdue: 'red',
};

export const OperateWorkspace = () => {
  const [allRows, setAllRows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [{ page, pageSize }, setPagination] = useState({ page: 1, pageSize: 10 });

  useEffect(() => {
    getWorkOrders()
      .then((data) => {
        setAllRows(
          data.map((wo) => ({
            id: wo.work_order_id,
            name: wo.work_order_name,
            status: wo.status,
            priority: wo.priority,
            technician: wo.technician_name,
            scheduled: wo.scheduled_date,
          })),
        );
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  // Derive stat counts from live data
  const counts = allRows.reduce((acc, row) => {
    acc[row.status] = (acc[row.status] || 0) + 1;
    return acc;
  }, {});

  const STATS = [
    { label: 'Open', value: counts['Open'] ?? 0 },
    { label: 'In Progress', value: counts['In Progress'] ?? 0 },
    { label: 'Closed', value: (counts['Completed'] ?? 0) + (counts['Closed'] ?? 0) },
    { label: 'Overdue', value: counts['Overdue'] ?? 0 },
  ];

  const start = (page - 1) * pageSize;
  const visibleRows = allRows.slice(start, start + pageSize);

  return (
    <div className="cs--overview-tab">
      {/* Stat row */}
      <div className="cs--priority-row">
        <Grid narrow>
          {STATS.map(({ label, value }) => (
            <Column key={label} sm={2} md={2} lg={4}>
              <StatCard label={label} value={isLoading ? '—' : value} />
            </Column>
          ))}
        </Grid>
      </div>

      {/* Work orders table */}
      <div className="cs--operate-table">
        {isLoading ? (
          <DataTableSkeleton columnCount={6} rowCount={10} />
        ) : (
          <>
            <DataTable rows={visibleRows} headers={HEADERS} isSortable={false}>
              {({ rows, headers, getTableProps, getHeaderProps, getRowProps }) => (
                <Table {...getTableProps()} size="sm">
                  <TableHead>
                    <TableRow>
                      {headers.map((header) => (
                        <TableHeader key={header.key} {...getHeaderProps({ header })}>
                          {header.header}
                        </TableHeader>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow key={row.id} {...getRowProps({ row })}>
                        {row.cells.map((cell) => (
                          <TableCell key={cell.id}>
                            {cell.info.header === 'status' ? (
                              <Tag type={STATUS_TYPE[cell.value] ?? 'gray'} size="sm">
                                {cell.value}
                              </Tag>
                            ) : (
                              cell.value
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </DataTable>
            <Pagination
              pageSizes={[10, 25]}
              totalItems={allRows.length}
              page={page}
              pageSize={pageSize}
              onChange={({ page: p, pageSize: ps }) => setPagination({ page: p, pageSize: ps })}
            />
          </>
        )}
      </div>
    </div>
  );
};
