/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */
import { getPost, getComments } from '../service/postHandlers.js';
import {
  getExternalPost,
  getExternalComments,
} from '../service/externalHandlers.js';
import { chat } from '../service/chatHandlers.js';
import { getData } from '../service/dataHandlers.js';
import defaultAlmHandlers from '../service/almHandlers.js';

/**
 * Registers all API routes on the given Express app instance.
 *
 * This function is reusable in both production and unit tests,
 * and allows swapping out route handlers for mocks if needed.
 * @param app - Express app instance OR msw router in case of unit testing
 * @param handlers - Route handlers (can be mocked for testing)
 * @param externalHandlers - External API mock handlers (can be mocked for testing)
 */
export const getRoutes = (
  app,
  handlers = { getPost, getComments },
  externalHandlers = { getExternalPost, getExternalComments },
  chatHandlers = { chat },
  dataVizHandlers = { getData },
  almHandlers = defaultAlmHandlers,
) => {
  // Client-facing API routes (these call the external routes below)
  app.get('/api/post/:id', handlers.getPost);
  app.get('/api/comments', handlers.getComments);

  // Chat route — classifies intent and returns a Claude-generated response
  app.post('/api/chat', chatHandlers.chat);

  // Mock "external" API routes (simulate external services)
  app.get('/api/external/post/:id', externalHandlers.getExternalPost);
  app.get('/api/external/comments', externalHandlers.getExternalComments);

  // Data visualization service — fetches structured datasets with auto-detected vizType
  app.get('/api/data/:datasetId', dataVizHandlers.getData);

  // ALM fake database routes
  app.get('/api/alm/locations', almHandlers.getLocations);
  app.get('/api/alm/assembly-lines', almHandlers.getAssemblyLines);
  app.get('/api/alm/assets', almHandlers.getAssets);
  app.get('/api/alm/assets/:id', almHandlers.getAsset);
  app.get('/api/alm/technicians', almHandlers.getTechnicians);
  app.get('/api/alm/suppliers', almHandlers.getSuppliers);
  app.get('/api/alm/parts', almHandlers.getParts);
  app.get('/api/alm/inventory', almHandlers.getInventory);
  app.get('/api/alm/work-orders', almHandlers.getWorkOrders);
  app.get('/api/alm/work-orders/:id', almHandlers.getWorkOrder);
};
