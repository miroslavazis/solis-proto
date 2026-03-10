/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Button } from '@carbon/react';
import { AiGenerate, Information } from '@carbon/icons-react';

export const AnalyzeWidget = () => {
  return (
    <div className="cs--sidekick-widget">
      <div className="cs--sidekick-widget__header">
        <h3 className="cs--sidekick-widget__title">Analyze this page</h3>
        <Button
          kind="ghost"
          size="sm"
          hasIconOnly
          renderIcon={Information}
          iconDescription="About this feature"
          onClick={() => console.log('analyze info')}
        />
      </div>

      <p className="cs--sidekick-widget__body">
        Generate a report that summarizes your current page and provides
        actionable recommendations.
      </p>

      <Button
        kind="primary"
        size="sm"
        renderIcon={AiGenerate}
        onClick={() => console.log('generate report')}
      >
        Generate report
      </Button>
    </div>
  );
};
