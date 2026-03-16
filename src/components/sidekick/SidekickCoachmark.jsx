/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useLayoutEffect, useState } from 'react';
import { Button } from '@carbon/react';

const FEATURES = [
  ['Automate across your stack', 'Trigger actions across IBM tools without leaving your workflow'],
  ['See the full picture', 'Unified insights across every product in your portfolio'],
  ['Reports that drive decisions', 'AI-generated summaries with clear, prioritized next steps'],
  ['Guided from day one', 'In-context help for setup, configuration, and beyond'],
];

const measure = () => {
  const btn = document.querySelector('[aria-label="Sidekick"]');
  if (!btn) return null;
  const rect = btn.getBoundingClientRect();
  const margin = 8;
  const cardWidth = Math.min(320, window.innerWidth - margin * 2);
  const rawCenterX = rect.left + rect.width / 2;
  const clampedLeft = Math.min(
    Math.max(rawCenterX, cardWidth / 2 + margin),
    window.innerWidth - cardWidth / 2 - margin
  );
  return { top: rect.bottom + 4, centerX: clampedLeft, caretOffset: rawCenterX - clampedLeft };
};

export const SidekickCoachmark = ({ open, onClose, onLearnMore }) => {
  const [pos, setPos] = useState(null);

  useLayoutEffect(() => {
    if (!open) return;
    setPos(measure());
    const onResize = () => setPos(measure());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  if (!open || !pos) return null;

  return (
    <div
      className="cs--coachmark"
      style={{ top: pos.top, left: pos.centerX }}
      role="dialog"
      aria-label="Meet Sidekick"
    >
      <span
        className="cs--coachmark__caret"
        aria-hidden="true"
        style={{ left: `calc(50% + ${pos.caretOffset}px)` }}
      />
      <p className="cs--coachmark__title">
        <strong>Meet Sidekick:</strong>{' '}Your AI assistant for IBM&apos;s enterprise toolchain.
      </p>
      <ol className="cs--coachmark__features">
        {FEATURES.map(([label, desc], i) => (
          <li key={i}>
            <strong>{i + 1}. {label}</strong>
            {' \u2014 '}
            {desc}
          </li>
        ))}
      </ol>
      <div className="cs--coachmark__actions">
        <Button kind="primary" size="sm" onClick={onLearnMore}>Learn more</Button>
        <Button kind="ghost" size="sm" onClick={onClose}>Close</Button>
      </div>
    </div>
  );
};
