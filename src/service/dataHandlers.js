/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { getDataset } from './dataService.js';

/**
 * GET /api/data/:datasetId
 *
 * Returns a normalized dataset with an auto-detected `vizType` field.
 * Accepts: datasetId as a URL parameter
 * Returns: { id, title, vizType, ...vizTypeSpecificFields }
 */
export const getData = async (req, res) => {
  const { datasetId } = req.params;

  if (!datasetId || typeof datasetId !== 'string') {
    return res
      .status(400)
      .json({ message: 'Missing or invalid "datasetId" parameter' });
  }

  try {
    const dataset = await getDataset(datasetId);

    if (!dataset) {
      return res
        .status(404)
        .json({ message: `Dataset "${datasetId}" not found` });
    }

    return res.json(dataset);
  } catch (error) {
    console.error('Data error:', error);
    return res.status(500).json({ message: 'Failed to retrieve dataset' });
  }
};

export default { getData };
