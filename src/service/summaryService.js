/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import { REGISTRY } from './datasets/index.js';

const client = new Anthropic();

// Cache so the widget load is instant after the first call.
let cachedSummary = null;

/**
 * Generates (and caches) a structured briefing for the Welcome widget with
 * separate highlights and recommendations arrays (max 3 each).
 *
 * @returns {Promise<{ highlights: string[], recommendations: string[] }>}
 */
export const getWelcomeSummary = async () => {
  if (cachedSummary) return cachedSummary;

  const vulns  = REGISTRY['guardium-vulnerabilities'];
  const events = REGISTRY['guardium-risk-events'];

  const highVulns  = vulns.rows.filter((r) => r.severity === 'High');
  const topVulns   = [...vulns.rows].sort((a, b) => b.cvss - a.cvss).slice(0, 3);

  const highEvents = events.rows.filter((r) => r.severity === 'High');
  const topEvents  = [...events.rows].sort((a, b) => b.risk_score - a.risk_score).slice(0, 3);

  const prompt = `You are a security-focused data platform assistant. Based on the platform security state below, return a JSON object with exactly two keys:
- "highlights": array of up to 3 short bullet strings summarizing the most important current facts (what is happening right now). Be specific — reference IDs, scores, counts.
- "recommendations": array of up to 3 short bullet strings with the most urgent actions the owner should take today.

Respond with raw JSON only — no markdown, no code fences.

Platform security state:
Vulnerabilities: ${vulns.rows.length} total, ${highVulns.length} high severity. Top 3 by CVSS: ${topVulns.map((v) => `${v.finding_id} "${v.test_name}" (CVSS ${v.cvss})`).join('; ')}.
Risk Events: ${events.rows.length} total, ${highEvents.length} high severity. Top 3 by risk score: ${topEvents.map((e) => `${e.event_id} "${e.risk_type}" (score ${e.risk_score}, ${e.status})`).join('; ')}.`;

  const response = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 400,
    messages: [{ role: 'user', content: prompt }],
  });

  const raw = response.content[0].text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/, '')
    .trim();
  cachedSummary = JSON.parse(raw);
  return cachedSummary;
};
