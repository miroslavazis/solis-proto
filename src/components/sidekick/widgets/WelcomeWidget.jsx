/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

export const WelcomeWidget = ({ config }) => {
  const { userName, priority1Count } = config;

  return (
    <div className="cs--sidekick-widget cs--welcome-widget">
      <h3 className="cs--welcome-widget__heading">Welcome, {userName}</h3>
      <p className="cs--welcome-widget__subheading">
        You have {priority1Count} priority items today
      </p>
    </div>
  );
};
