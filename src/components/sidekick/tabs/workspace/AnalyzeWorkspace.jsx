/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Grid, Column } from '@carbon/react';
import { DataWidget } from '../../widgets/DataWidget';
import workOrderAnalysisConfig from '../../config/widgets/work-order-analysis.json';
import resilienceConfig from '../../config/widgets/resilience.json';
import vulnerabilitiesConfig from '../../config/widgets/vulnerabilities.json';

export const AnalyzeWorkspace = () => (
  <div className="cs--overview-tab">
    <div className="cs--priority-row">
      <Grid narrow>
        <Column sm={4} md={8} lg={16}>
          <DataWidget config={workOrderAnalysisConfig} />
        </Column>
      </Grid>
    </div>

    <div className="cs--priority-row">
      <Grid narrow>
        <Column sm={4} md={4} lg={8}>
          <DataWidget config={resilienceConfig} />
        </Column>
        <Column sm={4} md={4} lg={8}>
          <DataWidget config={vulnerabilitiesConfig} />
        </Column>
      </Grid>
    </div>
  </div>
);
