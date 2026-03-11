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
 * Monitor — A customer must continuously observe a changing set of entities,
 *   signals, or conditions, evaluate them against expected norms or policies,
 *   and detect exceptions that may require attention or intervention.
 *   Sample utterances: "Show me all of my", "Bring up a view of all my"
 *
 * Analyze — A customer must explore data, evidence, or records to understand
 *   what is happening, why it is happening, or what to do next.
 *   Sample utterances: "Zoom in", "Tell me more about", "Show me more about"
 *
 * Compose — A customer must assemble and refine a structured output using
 *   reusable parts, templates, rules, or original content until it is ready
 *   to review, publish, execute, or hand off.
 *   Sample utterances: "I want to make", "Let's make", "Create", "Make"
 *
 * Operate — A customer must move work from intake through execution and
 *   resolution across a set of tasks, records, cases, jobs, or work orders.
 *   Each unit of work has a status, owner, priority, history, related context,
 *   and required next steps, and the user must retrieve the right information,
 *   make decisions, coordinate handoffs, and carry out or oversee the work
 *   to completion.
 *   Sample utterances: "List out"
 */
const MODES = ['Monitor', 'Analyze', 'Compose', 'Operate'];

/**
 * DOMAIN OBJECTS (noun)
 * Sourced from Asset Lifecycle Management domain.
 * This list may grow over time.
 */
const DOMAIN_OBJECTS = [
  'Assembly Line',
  'Asset',
  'Incident',
  'Work Order',
  'Part',
  'Technician',
  'Service',
  'Integration',
];

const SYSTEM_PROMPT = `You are an intent classifier for an asset lifecycle management system.

Classify the user's message into exactly one MODE and zero or one DOMAIN OBJECT from the lists below.

MODES:
- Monitor: A customer must continuously observe a changing set of entities, signals, or conditions, evaluate them against expected norms or policies, and detect exceptions that may require attention or intervention.
- Analyze: A customer must explore data, evidence, or records to understand what is happening, why it is happening, or what to do next.
- Compose: A customer must assemble and refine a structured output using reusable parts, templates, rules, or original content until it is ready to review, publish, execute, or hand off.
- Operate: A customer must move work from intake through execution and resolution across a set of tasks, records, cases, jobs, or work orders.

DOMAIN OBJECTS:
${DOMAIN_OBJECTS.join(', ')}

Return ONLY valid JSON with this exact structure — no explanation, no markdown:
{"verb": "<mode or null>", "noun": "<domain object or null>"}

Use JSON null (not the string "null") for any field that cannot be confidently determined from the message.

Examples:
- "Show me all of my work orders" → {"verb": "Monitor", "noun": "Work Order"}
- "Tell me more about this incident" → {"verb": "Analyze", "noun": "Incident"}
- "Create a new service request" → {"verb": "Compose", "noun": "Service"}
- "List out my assets" → {"verb": "Operate", "noun": "Asset"}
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

