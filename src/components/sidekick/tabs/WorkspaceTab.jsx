/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Workspace tab types, each corresponding to a user intent mode.
 *
 * Monitor  — observe entities, signals, and conditions against norms
 * Analyze  — explore data to understand what is happening and why
 * Compose  — assemble and refine structured output (forms, plans, reports)
 * Operate  — move work through intake, execution, and resolution
 */

export const WorkspaceTab = ({ type, label }) => (
  <div className="cs--workspace-tab" data-type={type}>
    <p className="cs--workspace-tab__placeholder">
      {label} workspace
    </p>
  </div>
);
