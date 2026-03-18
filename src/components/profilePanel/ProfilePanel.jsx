/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState, useEffect, useRef } from 'react';
import classNames from 'classnames';

import {
  Link,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TextArea,
} from '@carbon/react';
import { UserAvatar } from '@carbon/ibm-products';
import {
  ThemeSettings,
  ThemeMenuComplement,
  ThemeSwitcher,
} from '@carbon-labs/react-theme-settings';
import {
  getThemeSettings,
  setThemeSetting as updateThemeSetting,
  setHeaderInverse as updateHeaderInverse,
} from '../../utils/theme';

export const ProfilePanel = ({ open, appName = 'App' }) => {
  // Get initial values from cookies (single call to avoid redundant parsing)
  const initialSettings = getThemeSettings();

  const [activeTab, setActiveTab] = useState(0);

  const [themeSetting, setThemeSettingState] = useState(
    initialSettings.themeSetting,
  );

  const [themeMenuComplement, setThemeMenuComplementState] = useState(
    initialSettings.headerInverse,
  );

  const [personalization, setPersonalization] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem('sidekick-user-role') || '' : '')
  );

  const [companyContext, setCompanyContext] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem('sidekick-company-context') || '' : '')
  );

  const panelRef = useRef(null);

  useEffect(() => {
    if (open) {
      panelRef.current?.focus();
    }
  }, [open]);

  // Update theme setting
  const handleThemeSettingChange = (value) => {
    setThemeSettingState(value);
    updateThemeSetting(value);
  };

  // Update header inverse
  const handleThemeMenuComplementChange = (value) => {
    setThemeMenuComplementState(value);
    updateHeaderInverse(value);
  };

  const userProfile = {
    name: 'Miroslav Azis',
    email: 'miroslavazis@ibm.com',
  };

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      className={classNames('cs--profile-panel', {
        'cs--profile-panel--open': open,
      })}
      role="complementary"
      aria-label="User profile panel"
      aria-hidden={!open}
    >
      <Tabs
        selectedIndex={activeTab}
        onChange={({ selectedIndex }) => setActiveTab(selectedIndex)}
      >
        <div className="cs--sidekick-header">
          <TabList>
            <Tab>Global</Tab>
            <Tab>{appName}</Tab>
          </TabList>
        </div>

        <TabPanels>
          <TabPanel>
            <div className="cs--profile-tab">
              <div className="cs--sidekick-widget cs--profile-user-info">
                <div className="cs--profile-user-info__identity">
                  <UserAvatar
                    name={userProfile.name}
                    renderIcon=""
                    size="lg"
                    tooltipAlignment="bottom"
                  />
                  <div className="cds--profile-user-info__text-wrapper">
                    <div className="cds--profile-user-info__name">
                      {userProfile.name}
                    </div>
                    <div className="cds--profile-user-info__email">
                      {userProfile.email}
                    </div>
                  </div>
                </div>

                <ul className="cs--profile-links">
                  <li className="cs--profile-link">
                    <Link href="#">Account settings</Link>
                  </li>
                  <li className="cs--profile-link">
                    <Link href="#">Terms of service</Link>
                  </li>
                  <li className="cs--profile-link">
                    <Link href="#">Log out</Link>
                  </li>
                </ul>
              </div>

              <div className="cs--sidekick-widget cs--profile-personalization">
                <div className="cs--sidekick-widget__header">
                  <h3 className="cs--sidekick-widget__title">About you</h3>
                </div>
                <p className="cs--sidekick-widget__body">
                  Describe your role and how you use your products. This helps
                  personalize your AI experience.
                </p>
                <TextArea
                  id="profile-personalization"
                  labelText=""
                  placeholder="e.g. I'm a site reliability engineer managing cloud infrastructure for a fintech platform…"
                  rows={4}
                  value={personalization}
                  onChange={(e) => {
                    setPersonalization(e.target.value);
                    localStorage.setItem('sidekick-user-role', e.target.value);
                  }}
                />
              </div>

              <div className="cs--sidekick-widget cs--profile-personalization">
                <div className="cs--sidekick-widget__header">
                  <h3 className="cs--sidekick-widget__title">About your company</h3>
                </div>
                <p className="cs--sidekick-widget__body">
                  Describe your company, industry, and products. This helps the
                  assistant give more relevant, business-specific answers.
                </p>
                <TextArea
                  id="profile-company-context"
                  labelText=""
                  placeholder="e.g. We're a mid-size manufacturing company producing carbon bicycle frames, using IBM Maximo across 3 sites…"
                  rows={4}
                  value={companyContext}
                  onChange={(e) => {
                    setCompanyContext(e.target.value);
                    localStorage.setItem('sidekick-company-context', e.target.value);
                  }}
                />
              </div>
            </div>
          </TabPanel>

          <TabPanel>
            <div className="cs--profile-tab">
              <div className="cs--sidekick-widget cs--profile-settings">
                <ThemeSettings>
                  <ThemeSwitcher
                    onChange={handleThemeSettingChange}
                    value={themeSetting}
                  ></ThemeSwitcher>
                  <ThemeMenuComplement
                    id="theme-menu-complement"
                    labelText="Complement menu theme"
                    checked={themeMenuComplement}
                    onChange={handleThemeMenuComplementChange}
                  />
                </ThemeSettings>
              </div>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  );
};

export default ProfilePanel;
