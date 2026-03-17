/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useRef, useEffect, useImperativeHandle } from 'react';
import { DataVizWidget } from '../../widgets/DataVizWidget';
import { useSidekick } from '../../../../context/SidekickContext';

const OperateWorkspaceFallback = () => (
  <div className="cs--workspace cs--analyze-placeholder">
    <p className="cs--analyze-placeholder__text">No workspace data available.</p>
  </div>
);

export const OperateWorkspace = ({ tabId, workspaceConfig }) => {
  const { registerWorkspace, unregisterWorkspace } = useSidekick();

  const selfRef = useRef(null);
  useImperativeHandle(selfRef, () => ({
    getState: () => ({
      type: 'Operate',
      datasets: workspaceConfig?.map(w => w.datasetId) ?? [],
    }),
  }), [workspaceConfig]);

  useEffect(() => {
    if (!tabId) return;
    registerWorkspace(tabId, selfRef);
    return () => unregisterWorkspace(tabId);
  }, [tabId, registerWorkspace, unregisterWorkspace]);

  if (!workspaceConfig?.length) return <OperateWorkspaceFallback />;

  const [primary, ...secondary] = workspaceConfig;

  return (
    <div className="cs--workspace">
      {secondary.length > 0 && (
        <div className="cs--operate-secondary">
          {secondary.map(({ datasetId, title }) => (
            <DataVizWidget key={datasetId} config={{ title, datasetId }} />
          ))}
        </div>
      )}
      <div className="cs--operate-primary">
        <DataVizWidget
          config={{ title: primary.title, datasetId: primary.datasetId }}
          filterable
        />
      </div>
    </div>
  );
};
