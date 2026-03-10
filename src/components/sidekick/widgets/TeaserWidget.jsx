/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Button, Tag } from '@carbon/react';
import { ArrowRight, CloudMonitoring } from '@carbon/icons-react';

const ICON_MAP = {
  ArrowRight,
  CloudMonitoring,
};

export const TeaserWidget = ({ config }) => {
  const { title, badge, subtitle, body, icon, ctas } = config;
  const PromoIcon = ICON_MAP[icon];

  return (
    <div className="cs--sidekick-widget cs--optimization-widget">
      <div className="cs--optimization-widget__badge-row">
        <h3 className="cs--sidekick-widget__title">{title}</h3>
        {badge && (
          <Tag type={badge.type} size="sm">
            {badge.text}
          </Tag>
        )}
      </div>

      <div className="cs--optimization-widget__promo">
        <div className="cs--optimization-widget__promo-text">
          {subtitle && (
            <p className="cs--sidekick-widget__subtitle">{subtitle}</p>
          )}
          <p className="cs--sidekick-widget__body">{body}</p>
        </div>
        {PromoIcon && (
          <div
            className="cs--optimization-widget__promo-icon"
            aria-hidden="true"
          >
            <PromoIcon size={40} />
          </div>
        )}
      </div>

      <div className="cs--optimization-widget__ctas">
        {ctas.map((cta) => {
          const CtaIcon = cta.icon ? ICON_MAP[cta.icon] : undefined;
          return (
            <Button
              key={cta.label}
              kind="ghost"
              size="md"
              renderIcon={CtaIcon}
              href={cta.href}
            >
              {cta.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
