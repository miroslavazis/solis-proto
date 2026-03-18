/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { getWelcomeSummary } from './summaryService.js';

export const getSummary = async (req, res) => {
  try {
    const { userRole = '', companyContext = '' } = req.body ?? {};
    const summary = await getWelcomeSummary(userRole, companyContext);
    res.json({ summary });
  } catch (err) {
    console.error('Welcome summary error:', err);
    res.status(500).json({ message: 'Failed to generate summary' });
  }
};
