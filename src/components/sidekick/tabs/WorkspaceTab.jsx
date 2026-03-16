/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Workspace tab types, each corresponding to a user intent mode:
 *
 * Monitor  — priority rows of data widgets, identical structure to Overview
 * Analyze  — full-width primary widget + supporting widgets below
 * Compose  — canvas with block palette (left) and properties panel (right)
 * Operate  — KPI stat cards row + paginated work-orders table
 */

import { MonitorWorkspace } from './workspace/MonitorWorkspace';
import { AnalyzeWorkspace } from './workspace/AnalyzeWorkspace';
import { ComposeWorkspace } from './workspace/ComposeWorkspace';
import { OperateWorkspace } from './workspace/OperateWorkspace';

const WORKSPACE_MAP = {
  Monitor: MonitorWorkspace,
  Analyze: AnalyzeWorkspace,
  Compose: ComposeWorkspace,
  Operate: OperateWorkspace,
};

export const WorkspaceTab = ({ type, label, id, workspaceConfig }) => {
  const Workspace = WORKSPACE_MAP[type];

  if (!Workspace) {
    return (
      <div className="cs--workspace-tab">
        <p className="cs--workspace-tab__placeholder">Unknown workspace type: {type}</p>
      </div>
    );
  }

  return <Workspace label={label} tabId={id} workspaceConfig={workspaceConfig} />;
};
