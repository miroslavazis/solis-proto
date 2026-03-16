/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import Anthropic from '@anthropic-ai/sdk';

/**
 * MODE DEFINITIONS (verb)
 *
 * Monitor — A customer must watch a live dashboard or feed of signals,
 *   KPIs, or conditions over time and be alerted to anomalies or threshold
 *   breaches. Focus is on continuous observation, not individual records.
 *   Sample utterances: "Monitor", "Watch", "Track", "Alert me", "Dashboard",
 *   "Keep an eye on", "What's the health of"
 *
 * Analyze — A customer must explore data, evidence, or records to understand
 *   what is happening, why it is happening, or what to do next.
 *   Sample utterances: "Zoom in", "Tell me more about", "Show me more about",
 *   "Why did", "What caused", "Analyze", "Investigate"
 *
 * Compose — A customer must assemble and refine a structured output using
 *   reusable parts, templates, rules, or original content until it is ready
 *   to review, publish, execute, or hand off.
 *   Sample utterances: "I want to make", "Let's make", "Create", "Make",
 *   "Write", "Draft", "Build", "Generate a report"
 *
 * Operate — A customer needs a list of actionable records (work orders,
 *   tasks, cases, assets) to review, prioritize, assign, update, or act on.
 *   Focus is on individual records and taking action, not aggregate dashboards.
 *   Sample utterances: "List", "Show me a list of", "Show me all", "Get me",
 *   "What are my", "Which work orders", "Open work orders", "Assign",
 *   "Update", "Close out", "What's the status of"
 */
const MODES = ['Monitor', 'Analyze', 'Compose', 'Operate'];

/**
 * DOMAIN OBJECTS (noun)
 * Covers Asset Lifecycle Management and App Observability domains.
 * This list may grow over time.
 */
const DOMAIN_OBJECTS = [
  // ALM
  'Assembly Line',
  'Asset',
  'Incident',
  'Work Order',
  'Part',
  'Technician',
  'Service',
  'Integration',
  // App Observability (Concert)
  'Application',
  // Data Security (Guardium)
  'Vulnerability',
  'Risk Event',
  'Data Store',
];

const SYSTEM_PROMPT = `You are an intent classifier for an asset lifecycle management system.

Classify the user's message into exactly one MODE and zero or one DOMAIN OBJECT from the lists below.

MODES:
- Monitor: Watch a live dashboard or feed of signals and KPIs over time; alerts and threshold breaches; continuous observation — NOT individual records or lists.
- Analyze: Explore data or records to understand what happened, why, or what to do next; deep-dive into a specific entity or event.
- Compose: Assemble, write, or generate a structured artifact — report, document, form, template — that will be reviewed or published.
- Operate: Retrieve, list, assign, update, or act on individual records (work orders, assets, tasks, cases); anything involving a list of actionable items or taking action on a specific record.

KEY DISTINCTION — Monitor vs Operate:
- "Show me a list of work orders" → Operate (list of records to act on)
- "Monitor my assets" → Monitor (live dashboard / ongoing observation)
- "What are my open work orders?" → Operate (retrieving records)
- "Track asset health over time" → Monitor (continuous observation)

DOMAIN OBJECTS:
${DOMAIN_OBJECTS.join(', ')}

Return ONLY valid JSON with this exact structure — no explanation, no markdown:
{"verb": "<mode or null>", "noun": "<domain object or null>"}

Use JSON null (not the string "null") for any field that cannot be confidently determined from the message.

Examples:
- "Show me a list of work orders" → {"verb": "Operate", "noun": "Work Order"}
- "Show me all my open work orders" → {"verb": "Operate", "noun": "Work Order"}
- "What work orders are assigned to me?" → {"verb": "Operate", "noun": "Work Order"}
- "Monitor my assembly lines" → {"verb": "Monitor", "noun": "Assembly Line"}
- "Keep an eye on asset health" → {"verb": "Monitor", "noun": "Asset"}
- "Give me an overview of my assets" → {"verb": "Monitor", "noun": "Asset"}
- "Tell me more about this incident" → {"verb": "Analyze", "noun": "Incident"}
- "Why did the error rate spike?" → {"verb": "Analyze", "noun": null}
- "Show me the details of this work order" → {"verb": "Analyze", "noun": "Work Order"}
- "Create a maintenance report" → {"verb": "Compose", "noun": null}
- "Show me a list of work orders" → {"verb": "Operate", "noun": "Work Order"}
- "Bring up a list of open work orders" → {"verb": "Operate", "noun": "Work Order"}
- "Assign this work order to Maria" → {"verb": "Operate", "noun": "Work Order"}
- "Show me my applications" → {"verb": "Operate", "noun": "Application"}
- "List all applications" → {"verb": "Operate", "noun": "Application"}
- "What applications do I have?" → {"verb": "Operate", "noun": "Application"}
- "Show me vulnerabilities on my data stores" → {"verb": "Operate", "noun": "Vulnerability"}
- "List vulnerabilities" → {"verb": "Operate", "noun": "Vulnerability"}
- "Show me risk events" → {"verb": "Operate", "noun": "Risk Event"}
- "What are the open risk events?" → {"verb": "Operate", "noun": "Risk Event"}
- "Show me data store vulnerabilities" → {"verb": "Operate", "noun": "Vulnerability"}
- "hello" → {"verb": null, "noun": null}`;

const client = new Anthropic();

/**
 * Classifies a user message into a structured user intent.
 *
 * @param {string} text - The raw user message
 * @returns {Promise<{ verb: string|null, noun: string|null, intent: string|null }>}
 */
export const resolveIntent = async (text) => {
  const response = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 64,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: text }],
  });

  const raw = response.content[0]?.text?.trim() ?? '{}';

  let verb = null;
  let noun = null;

  try {
    // Extract the first JSON object found — handles markdown code fences or extra text
    const jsonMatch = raw.match(/\{[\s\S]*?\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);

    // Case-insensitive match against canonical values
    const rawVerb = typeof parsed.verb === 'string' ? parsed.verb.trim() : null;
    const rawNoun = typeof parsed.noun === 'string' ? parsed.noun.trim() : null;

    verb = MODES.find((m) => m.toLowerCase() === rawVerb?.toLowerCase()) ?? null;
    noun = DOMAIN_OBJECTS.find((d) => d.toLowerCase() === rawNoun?.toLowerCase()) ?? null;
  } catch {
    // If parsing fails, intent remains null
  }

  const intent = verb && noun ? `${verb} ${noun}` : verb ?? null;

  return { verb, noun, intent };
};

