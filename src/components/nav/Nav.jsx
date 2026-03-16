/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useState } from 'react';
import {
  Header,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuButton,
  HeaderName,
  HeaderNavigation,
  SideNav,
  SideNavItems,
  SkipToContent,
} from '@carbon/react';

import {
  LogoGithub,
  MagicWand,
  Search,
  Switcher as SwitcherIcon,
  UserAvatar,
} from '@carbon/icons-react';
import { Link as RouterLink, useLocation } from 'react-router';
import { ProfilePanel } from '../profilePanel/ProfilePanel';
import { SidekickCoachmark } from '../sidekick/SidekickCoachmark';
import { SidekickPanel } from '../sidekick/SidekickPanel';
import { SidekickProvider } from '../../context/SidekickContext';

import { routesInHeader, routesInSideNav } from '../../routes/config';
import { NavHeaderItems } from './NavHeaderItems';
import { NavSideItems } from './NavSideItems';

export const Nav = () => {
  const location = useLocation();
  const [isSideNavExpanded, setIsSideNavExpanded] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSidekickOpen, setIsSidekickOpen] = useState(false);
  const [isSidekickFirstLoad, setIsSidekickFirstLoad] = useState(true);

  const toggleNav = () => {
    // Reason for this implementation of state change through an updater function:
    // https://react.dev/reference/react/useState#updating-state-based-on-the-previous-state
    setIsSideNavExpanded((isExpanded) => !isExpanded);
  };

  const handleProfileOpen = () => {
    setIsProfileOpen((prev) => !prev);
  };

  const handleSidekickToggle = () => {
    setIsSidekickFirstLoad(false);
    setIsSidekickOpen((prev) => !prev);
  };

  const handleCoachmarkLearnMore = () => {
    setIsSidekickFirstLoad(false);
    setIsSidekickOpen(true);
  };

  return (
    <>
      <Header aria-label="fed-at-ibm">
        <SkipToContent />
        <HeaderMenuButton
          aria-label={isSideNavExpanded ? 'Close menu' : 'Open menu'}
          onClick={toggleNav}
          isCollapsible={true}
          isActive={isSideNavExpanded}
          aria-expanded={isSideNavExpanded}
        />
        <HeaderName as={RouterLink} to="/" prefix="IBM">
          watsonx.data
        </HeaderName>
        {routesInHeader.length > 0 && (
          <HeaderNavigation aria-label="fed-at-ibm">
            <NavHeaderItems
              routesInHeader={routesInHeader}
              currentPath={location.pathname}
            />
          </HeaderNavigation>
        )}
        <HeaderGlobalBar>
          <HeaderGlobalAction aria-label="Search">
            <Search size={20} />
          </HeaderGlobalAction>
          <HeaderGlobalAction
            aria-label="Sidekick"
            onClick={handleSidekickToggle}
            tooltipAlignment="end"
            className={isSidekickFirstLoad ? 'cs--sidekick-btn--first-load' : undefined}
          >
            <MagicWand size={20} />
          </HeaderGlobalAction>
          <HeaderGlobalAction
            aria-label="User profile"
            tooltipAlignment="end"
            onClick={handleProfileOpen}
          >
            <UserAvatar size={20} />
          </HeaderGlobalAction>
          <HeaderGlobalAction aria-label="App switcher" tooltipAlignment="end">
            <SwitcherIcon size={20} />
          </HeaderGlobalAction>
        </HeaderGlobalBar>

      </Header>
      <SidekickCoachmark
        open={isSidekickFirstLoad}
        onClose={() => setIsSidekickFirstLoad(false)}
        onLearnMore={handleCoachmarkLearnMore}
      />
      <ProfilePanel open={isProfileOpen} appName="watsonx.data" />
      <SidekickProvider>
        <SidekickPanel
          open={isSidekickOpen}
          onClose={() => setIsSidekickOpen(false)}
        />
      </SidekickProvider>
      <SideNav
        aria-label="Side navigation"
        expanded={isSideNavExpanded}
        isPersistent={true}
        isRail={true}
      >
        <SideNavItems>
          <NavSideItems
            routesInSideNav={routesInSideNav}
            currentPath={location.pathname}
          />
        </SideNavItems>
      </SideNav>
    </>
  );
};
