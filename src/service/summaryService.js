/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';
import { REGISTRY } from './datasets/index.js';

const client = new Anthropic();

/**
 * Generates a structured briefing for the Welcome widget with separate
 * highlights and recommendations arrays (max 3 each). Draws from all
 * available domains; uses the user's role to determine what matters most
 * and the company context to frame findings in business terms.
 *
 * @param {string} [userRole]
 * @param {string} [companyContext]
 * @returns {Promise<{ highlights: string[], recommendations: string[] }>}
 */
export const getWelcomeSummary = async (userRole = '', companyContext = '') => {
  // ── ALM ─────────────────────────────────────────────────────────────────────
  const woKpis      = REGISTRY['work-order-kpis'].metrics.items;
  const assetKpis   = REGISTRY['asset-kpis'].metrics.items;
  const workOrders  = REGISTRY['work-orders'].rows;
  const lowStock    = REGISTRY['low-stock-parts'].chartData;
  const incByType   = REGISTRY['incidents-by-type'].chartData;
  const assetHealth = REGISTRY['asset-health'].chartData;

  const openWOs      = woKpis.find((i) => i.label === 'Open')?.value ?? '?';
  const overdueWOs   = woKpis.find((i) => i.label === 'Open')?.total ?? '?';
  const criticalWOs  = workOrders.filter((wo) => wo.priority === 'Critical' && wo.status !== 'Closed').length;
  const pendingParts = woKpis.find((i) => i.label === 'Pending Parts')?.value ?? '?';
  const healthLatest = assetHealth.at(-1);
  const healthFirst  = assetHealth.at(0);
  const lowStockList = lowStock.map((p) => p.group).join(', ');
  const topIncident  = [...incByType].sort((a, b) => b.value - a.value)[0];
  const inMaint      = assetKpis.find((i) => i.label === 'In Maintenance')?.value ?? '?';

  // ── Observability ────────────────────────────────────────────────────────────
  const appInventory  = REGISTRY['app-inventory'].rows;
  const appSecKpis    = REGISTRY['app-security-kpis'].metrics.items;
  const criticalApps  = appInventory.filter((a) => a.criticality === 'Critical');
  const topRiskyApps  = [...appInventory].sort((a, b) => b.riskScore - a.riskScore).slice(0, 3);
  const totalCves     = appSecKpis.find((i) => i.label === 'Total CVEs')?.value ?? '?';
  const criticalCves  = appSecKpis.find((i) => i.label === 'Total CVEs')?.total ?? '?';
  const avgRiskScore  = appSecKpis.find((i) => i.label === 'Avg Risk Score')?.value ?? '?';

  // ── Data Security ────────────────────────────────────────────────────────────
  const vulns       = REGISTRY['guardium-vulnerabilities'].rows;
  const events      = REGISTRY['guardium-risk-events'].rows;
  const highVulns   = vulns.filter((r) => r.severity === 'High');
  const topVulns    = [...vulns].sort((a, b) => b.cvss - a.cvss).slice(0, 3);
  const highEvents  = events.filter((r) => r.severity === 'High' && r.status !== 'Closed');
  const topEvents   = [...events].sort((a, b) => b.risk_score - a.risk_score).slice(0, 3);

  const userCtx    = userRole      ? `\nUser role: ${userRole}`            : '';
  const companyCtx = companyContext ? `\nCompany context: ${companyContext}` : '';

  const prompt = `You are a cross-product IBM AI assistant.${userCtx}${companyCtx}

Using the platform state snapshot below, return a JSON object with exactly two keys:
- "highlights": array of up to 3 short bullet strings covering the most important facts RIGHT NOW across all domains. Be specific — name IDs, scores, counts. Where company context is provided, relate findings to real business impact (e.g. athlete data exposure, production line disruption, frame output delays).
- "recommendations": array of up to 3 short bullet strings with the most urgent actions to take today, prioritized by the user's role. If no role is provided, surface the highest-risk items across all domains.

IMPORTANT: Use the user's role to decide what to surface. For example:
- An operations or maintenance role → prioritize ALM (work orders, asset health, parts)
- A security or compliance role → prioritize data security (vulnerabilities, risk events)
- A platform or engineering role → prioritize observability (app risk scores, CVEs)
- A general or executive role → surface the single most critical item from each domain

Respond with raw JSON only — no markdown, no code fences.

--- PLATFORM STATE SNAPSHOT ---

[ALM — Asset Lifecycle Management]
Work Orders: ${openWOs} open, ${overdueWOs} overdue, ${criticalWOs} critical priority.
Pending parts blocking ${pendingParts} work orders.
Parts below reorder point: ${lowStockList}.
Asset health score: ${healthFirst?.key} ${healthFirst?.value} → ${healthLatest?.key} ${healthLatest?.value} (declining trend).
Assets in maintenance: ${inMaint}. Top incident type: ${topIncident?.group} (${topIncident?.value} incidents).

[Observability — Application Security]
${criticalApps.length} critical-risk applications. Avg risk score: ${avgRiskScore}. Total CVEs: ${totalCves} (${criticalCves} critical).
Top 3 by risk score: ${topRiskyApps.map((a) => `${a.name} (${a.riskScore}, ${a.criticality}, ${a.totalCves} CVEs, ${a.exposure})`).join('; ')}.

[Data Security — Guardium]
Vulnerabilities: ${vulns.length} total, ${highVulns.length} high severity. Top 3 by CVSS: ${topVulns.map((v) => `${v.finding_id} "${v.test_name}" (CVSS ${v.cvss})`).join('; ')}.
Risk Events: ${events.length} total, ${highEvents.length} high-severity open. Top 3 by risk score: ${topEvents.map((e) => `${e.event_id} "${e.risk_type}" (score ${e.risk_score}, ${e.status})`).join('; ')}.`;

  const response = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 800,
    messages: [{ role: 'user', content: prompt }],
  });

  const raw = response.content[0].text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/, '')
    .trim();

  // Extract the JSON object in case there is any surrounding text
  const match = raw.match(/\{[\s\S]*\}/);
  return JSON.parse(match ? match[0] : raw);
};
