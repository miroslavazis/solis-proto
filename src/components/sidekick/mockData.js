/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

export const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'user',
    content: 'Why did my erroneous call rate spike at 8am?',
    timestamp: '12:46',
  },
  {
    id: 2,
    role: 'assistant',
    name: 'watsonx',
    timestamp: '12:46',
    segments: [
      {
        type: 'paragraph',
        text: 'The spike in the erroneous call rate likely indicates a transient issue that affected your system or service during that time. Here are some potential causes to investigate:',
      },
      {
        type: 'list',
        items: [
          {
            label: 'Deployment or Configuration Change',
            text: 'Was there a code deployment, infrastructure update, or configuration change scheduled around 8am?',
          },
          {
            label: 'Dependency Failure',
            text: 'Check for spikes in 5XX or 4XX status codes in the HTTP status chart.',
          },
          {
            label: 'Traffic Surge or Load Imbalance',
            text: 'Compare the "Calls per second" metric around that time to see if there was a surge.',
          },
          {
            label: 'Authentication or Authorization Issues',
            text: 'If tokens expired or access controls changed, calls could have started failing due to 401/403 errors.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Would you like help correlating this with logs, deployment history, or setting up alerts to catch similar issues in the future?',
      },
    ],
  },
];
