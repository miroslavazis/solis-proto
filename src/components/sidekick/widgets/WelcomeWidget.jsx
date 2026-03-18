/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect } from 'react';
import { InlineLoading } from '@carbon/react';

// Module-level cache — persists for the lifetime of the page, survives
// component unmount/remount cycles (sidekick open/close).
let cachedBriefing = null;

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
  const [briefing, setBriefing] = useState(cachedBriefing);

  useEffect(() => {
    if (cachedBriefing) return;
    fetch('/api/welcome-summary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userRole: localStorage.getItem('sidekick-user-role') || '',
        companyContext: localStorage.getItem('sidekick-company-context') || '',
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        cachedBriefing = data.summary;
        setBriefing(data.summary);
      })
      .catch((err) => {
        console.error('Welcome summary failed:', err);
        setBriefing(null);
      });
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
