/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { DataVizWidget } from '../../widgets/DataVizWidget';

/**
 * Shown when no workspaceConfig has been generated yet (e.g. on first render
 * before the API response arrives, or for non-Analyze tabs).
 */
const AnalyzeWorkspacePlaceholder = () => (
  <div className="cs--workspace cs--workspace--analyze cs--analyze-placeholder">
    <p className="cs--analyze-placeholder__text">
      Ask the assistant to analyze a data object — for example,
      &ldquo;show me my assets&rdquo; or &ldquo;analyze work orders&rdquo;.
    </p>
  </div>
);

/**
 * Renders a Claude-generated workspace layout for an Analyze intent.
 *
 * workspaceConfig is an array of { datasetId, title } produced by
 * analyzeService.generateWorkspaceConfig(). The first item is rendered
 * full-width as the primary view; the remaining items appear in a
 * 2-column grid of supporting charts/metrics below.
 *
 * @param {{ workspaceConfig: Array<{ datasetId: string, title: string }>|null }} props
 */
export const AnalyzeWorkspace = ({ workspaceConfig }) => {
  if (!workspaceConfig?.length) {
    return <AnalyzeWorkspacePlaceholder />;
  }

  const [primary, ...secondary] = workspaceConfig;

  return (
    <div className="cs--workspace cs--workspace--analyze">
      {/* Primary — full-width record list or most important view */}
      <div className="cs--analyze-primary">
        <DataVizWidget config={{ title: primary.title, datasetId: primary.datasetId }} />
      </div>

      {/* Secondary — 2-column grid of supporting charts and metric tiles */}
      {secondary.length > 0 && (
        <div className="cs--analyze-secondary">
          {secondary.map(({ datasetId, title }) => (
            <DataVizWidget key={datasetId} config={{ title, datasetId }} />
          ))}
        </div>
      )}
    </div>
  );
};
