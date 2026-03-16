/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect } from 'react';
import { InlineLoading } from '@carbon/react';

const BriefingSection = ({ label, items }) => (
  <div className="cs--welcome-widget__column">
    <p className="cs--welcome-widget__section-label">{label}</p>
    <ul className="cs--welcome-widget__list" style={{ listStyleType: 'disc' }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </div>
);

export const WelcomeWidget = ({ config }) => {
  const { userName } = config;
  const [briefing, setBriefing] = useState(null);

  useEffect(() => {
    fetch('/api/welcome-summary')
      .then((res) => res.json())
      .then((data) => setBriefing(data.summary))
      .catch(() => setBriefing(null));
  }, []);

  return (
    <div className="cs--sidekick-widget cs--welcome-widget">
      <h3 className="cs--welcome-widget__heading">Welcome, {userName}</h3>

      {briefing === null ? (
        <InlineLoading description="Generating briefing…" />
      ) : (
        <div className="cs--welcome-widget__briefing">
          <BriefingSection label="Highlights" items={briefing.highlights} />
          <BriefingSection label="Recommendations" items={briefing.recommendations} />
        </div>
      )}
    </div>
  );
};
