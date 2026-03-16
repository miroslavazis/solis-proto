/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import { listDatasets, analyzeShape } from './dataService.js';
import { FALLBACK_CONFIGS as DOMAIN_FALLBACKS } from './datasets/index.js';

const client = new Anthropic();

/**
 * Auto-generated catalog of all registered datasets.
 * Updates automatically when new domain files are added to datasets/index.js.
 */
const DATASET_CATALOG =
  'Available datasets (id — description — vizType):\n' +
  listDatasets()
    .map((ds) => `- ${ds.id.padEnd(28)} — ${ds.title} — ${analyzeShape(ds)}`)
    .join('\n');

const DEFAULT_FALLBACK = [
  { datasetId: 'kpi-summary', title: 'Operational KPIs' },
  { datasetId: 'asset-health', title: 'Asset Health' },
  { datasetId: 'incidents-by-type', title: 'Incidents by Type' },
  { datasetId: 'work-orders', title: 'Open Work Orders' },
];

/**
 * Asks Claude Haiku to select 4 datasets from the catalog that are most
 * relevant to the given noun, ordered: primary record list first, then
 * supporting charts/metrics.
 *
 * Returns an array of `{ datasetId, title }` objects.
 * Falls back to a hardcoded config on parse failure.
 *
 * @param {string|null} noun - Classified domain noun (e.g. "Asset", "Work Order")
 * @returns {Promise<Array<{ datasetId: string, title: string }>>}
 */
export const generateWorkspaceConfig = async (noun) => {
  if (!noun) return DEFAULT_FALLBACK;

  try {
    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 256,
      system: `You are a data workspace layout assistant for an asset lifecycle management system.
Given a domain object noun and a catalog of available datasets, select exactly 4 datasets
most relevant to analyzing that noun. Order them: primary record list or most important view
first, then 3 supporting charts or metric tiles. Return ONLY a JSON array with no explanation:
[{ "datasetId": "...", "title": "..." }, ...]`,
      messages: [
        {
          role: 'user',
          content: `Noun: "${noun}"\n\n${DATASET_CATALOG}`,
        },
      ],
    });

    const raw = response.content[0]?.text?.trim() ?? '';
    const json = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    const parsed = JSON.parse(json);

    if (
      Array.isArray(parsed) &&
      parsed.length > 0 &&
      parsed.every((item) => typeof item.datasetId === 'string' && typeof item.title === 'string')
    ) {
      return parsed.slice(0, 4);
    }
  } catch {
    // Fall through to fallback
  }

  return DOMAIN_FALLBACKS[noun] ?? DEFAULT_FALLBACK;
};

export default { generateWorkspaceConfig };
