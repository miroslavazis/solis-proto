/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */
import { chat } from '../service/chatHandlers.js';
import { getData } from '../service/dataHandlers.js';
import { getSummary } from '../service/summaryHandlers.js';
import defaultAlmHandlers from '../service/almHandlers.js';
import defaultSidekickSessionHandlers from '../service/sidekickSessionHandlers.js';
import { handleMcpRequest as almMcp } from '../mcp/almServer.js';
import { handleMcpRequest as guardiumMcp } from '../mcp/guardiumServer.js';
import { handleMcpRequest as concertMcp } from '../mcp/concertServer.js';

const defaultMcpHandlers = { alm: almMcp, guardium: guardiumMcp, concert: concertMcp };

/**
 * Registers all API routes on the given Express app instance.
 *
 * This function is reusable in both production and unit tests,
 * and allows swapping out route handlers for mocks if needed.
 * @param app - Express app instance OR msw router in case of unit testing
 * @param handlers - Route handlers (can be mocked for testing)
 */
export const getRoutes = (
  app,
  chatHandlers = { chat },
  dataVizHandlers = { getData },
  almHandlers = defaultAlmHandlers,
  sidekickSessionHandlers = defaultSidekickSessionHandlers,
  mcpHandlers = defaultMcpHandlers,
) => {
  // Welcome summary — Claude-generated status briefing for the Overview widget
  app.post('/api/welcome-summary', getSummary);

  // Chat route — classifies intent and returns a Claude-generated response
  app.post('/api/chat', chatHandlers.chat);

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

  // MCP server endpoints — each represents a product backend
  // GET requests (SSE event stream) are not used in stateless mode; return 405.
  app.get('/mcp/alm',      (_req, res) => res.status(405).end());
  app.get('/mcp/guardium', (_req, res) => res.status(405).end());
  app.get('/mcp/concert',  (_req, res) => res.status(405).end());
  app.post('/mcp/alm',      mcpHandlers.alm);
  app.post('/mcp/guardium', mcpHandlers.guardium);
  app.post('/mcp/concert',  mcpHandlers.concert);

  // Sidekick session history routes
  app.get('/api/sessions', sidekickSessionHandlers.getSessions);
  app.get('/api/sessions/:id', sidekickSessionHandlers.getSessionById);
  app.post('/api/sessions', sidekickSessionHandlers.createSessionHandler);
  app.put('/api/sessions/:id', sidekickSessionHandlers.updateSessionHandler);
  app.patch('/api/sessions/:id/title', sidekickSessionHandlers.refreshTitleHandler);
  app.delete('/api/sessions/:id', sidekickSessionHandlers.deleteSessionHandler);
};
