/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Client-side API functions for the ALM fake database routes.
 */

const buildUrl = (path, params = {}) => {
  const url = new URL(path, window.location.origin);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  });
  return url.toString();
};

const fetchJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`ALM API error: ${response.status}`);
  return response.json();
};

export const getLocations = () => fetchJson('/api/alm/locations');

export const getAssemblyLines = (locationId) =>
  fetchJson(buildUrl('/api/alm/assembly-lines', { locationId }));

export const getAssets = ({ locationId, lineId, status } = {}) =>
  fetchJson(buildUrl('/api/alm/assets', { locationId, lineId, status }));

export const getAsset = (id) => fetchJson(`/api/alm/assets/${id}`);

export const getTechnicians = (locationId) =>
  fetchJson(buildUrl('/api/alm/technicians', { locationId }));

export const getSuppliers = () => fetchJson('/api/alm/suppliers');

export const getParts = (category) =>
  fetchJson(buildUrl('/api/alm/parts', { category }));

export const getInventory = ({ locationId, partId } = {}) =>
  fetchJson(buildUrl('/api/alm/inventory', { locationId, partId }));

export const getWorkOrders = ({ status, priority, assetId, technicianId } = {}) =>
  fetchJson(
    buildUrl('/api/alm/work-orders', { status, priority, assetId, technicianId }),
  );

export const getWorkOrder = (id) => fetchJson(`/api/alm/work-orders/${id}`);
