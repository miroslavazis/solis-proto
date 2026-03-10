/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Link, Button } from '@carbon/react';
import { Information, WarningAlt, CriticalSeverity } from '@carbon/icons-react';

const ICON_MAP = {
  WarningAlt,
  CriticalSeverity,
};

const ICON_COLOR_CLASS = {
  warning: 'cs--resilience-warning-icon',
  error: 'cs--vuln-priority-icon',
};

const ActionItem = ({ item }) => (
  <li key={item.id} className="cs--action-item">
    <div className="cs--action-item__top">
      <span className="cs--action-item__title">{item.title}</span>
      <span
        className={`cs--impact-tag cs--impact-tag--${item.impact.toLowerCase()}`}
      >
        {item.impact} impact
      </span>
    </div>
    <p className="cs--action-item__description">{item.description}</p>
  </li>
);

const CveItem = ({ item }) => (
  <li key={item.id} className="cs--cve-item">
    <div className="cs--cve-item__top">
      <span className="cs--cve-item__id">{item.id}</span>
      <span className="cs--cve-item__score">Risk score: {item.riskScore}</span>
    </div>
    <p className="cs--cve-item__remediation">{item.remediation}</p>
  </li>
);

export const DataWidget = ({ config }) => {
  const { title, infoDescription, scorePoint, metrics, list } = config;

  return (
    <div className="cs--sidekick-widget">
      {/* Header */}
      <div className="cs--sidekick-widget__header">
        <h3 className="cs--sidekick-widget__title">{title}</h3>
        <Button
          kind="ghost"
          size="sm"
          hasIconOnly
          renderIcon={Information}
          iconDescription={infoDescription}
          onClick={() => console.log(`${title} info`)}
        />
      </div>

      {/* Score point (e.g. Resilience) */}
      {scorePoint &&
        (() => {
          const Icon = ICON_MAP[scorePoint.icon];
          const iconClass = ICON_COLOR_CLASS[scorePoint.iconColor];
          return (
            <>
              <p className="cs--widget-row-label">{scorePoint.label}</p>
              <div className="cs--resilience-score-row">
                {Icon && (
                  <span className={iconClass} aria-hidden="true">
                    <Icon size={20} />
                  </span>
                )}
                <span
                  className="cs--resilience-score"
                  aria-label={`${scorePoint.label} ${scorePoint.value} out of ${scorePoint.maxValue}`}
                >
                  {scorePoint.value}
                </span>
                <span
                  className="cs--resilience-score__denom"
                  aria-hidden="true"
                >
                  /{scorePoint.maxValue}
                </span>
              </div>
            </>
          );
        })()}

      {/* Metrics grid (e.g. Vulnerabilities) */}
      {metrics && (
        <div
          className="cs--vuln-metrics"
          role="group"
          aria-label={metrics.ariaLabel}
        >
          {metrics.items.map((metric) => {
            const Icon = ICON_MAP[metric.icon];
            return (
              <div key={metric.label}>
                <p className="cs--vuln-metric__label">{metric.label}</p>
                <p className="cs--vuln-metric__value">
                  {Icon && (
                    <span className="cs--vuln-priority-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                  )}
                  <span aria-label={`${metric.value} ${metric.label}`}>
                    {metric.value}
                  </span>
                </p>
                <p className="cs--vuln-metric__total">
                  {metric.totalLabel}: {metric.total}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* List section */}
      <div className="cs--widget-row-header">
        <span className="cs--widget-row-label">{list.label}</span>
        <Link
          href="#"
          onClick={(e) => {
            e.preventDefault();
            console.log(`view all: ${list.label}`);
          }}
        >
          {list.viewAllText} ({list.total})
        </Link>
      </div>

      <ul className="cs--action-list" aria-label={list.ariaLabel}>
        {list.items.map((item) =>
          item.type === 'cve' ? (
            <CveItem key={item.id} item={item} />
          ) : (
            <ActionItem key={item.id} item={item} />
          ),
        )}
      </ul>
    </div>
  );
};
