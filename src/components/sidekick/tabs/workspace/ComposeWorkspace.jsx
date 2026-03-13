/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Button } from '@carbon/react';
import {
  Heading,
  TextCreation,
  TableOfContents,
  ChartLine,
  StringText,
} from '@carbon/icons-react';

const BLOCK_TYPES = [
  { label: 'Section', icon: Heading },
  { label: 'Text', icon: TextCreation },
  { label: 'Table', icon: TableOfContents },
  { label: 'Chart', icon: ChartLine },
  { label: 'Form field', icon: StringText },
];

export const ComposeWorkspace = () => (
  <div className="cs--compose-workspace">
    {/* Floating palette — centered at the top of the canvas */}
    <div
      className="cs--compose-floating-palette"
      role="toolbar"
      aria-label="Block types"
    >
      {BLOCK_TYPES.map(({ label, icon: Icon }) => (
        <Button
          key={label}
          kind="ghost"
          size="sm"
          renderIcon={Icon}
          iconDescription={label}
          hasIconOnly
          tooltipPosition="bottom"
          onClick={() => {}}
        />
      ))}
    </div>

    {/* Canvas — fills the full workspace */}
    <div className="cs--compose-canvas">
      <p className="cs--compose-canvas__empty">Drop blocks here to start building</p>
    </div>
  </div>
);
