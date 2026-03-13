/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SideNavDivider, SideNavLink, SideNavMenu, SideNavMenuItem } from '@carbon/react';
import { Link as RouterLink } from 'react-router';

const destinationProps = (path, carbon, currentPath) =>
  path
    ? {
        as: RouterLink,
        isActive: path === currentPath,
      }
    : {
        href: carbon.href,
      };

const NavItem = ({ path, carbon, currentPath }) => {
  if (carbon.inSubMenu || !carbon?.label) return null;

  if (carbon.subMenu) {
    return (
      <SideNavMenu
        key={path ?? carbon.label}
        renderIcon={carbon.icon}
        title={carbon.label}
      >
        {carbon.subMenu.map((subRoute) => (
          <SideNavMenuItem
            key={subRoute.path ?? subRoute.carbon.label}
            {...destinationProps(subRoute.path, subRoute.carbon, currentPath)}
          >
            {subRoute.carbon.label}
          </SideNavMenuItem>
        ))}
      </SideNavMenu>
    );
  }

  return (
    <SideNavLink
      key={path ?? carbon.label}
      renderIcon={carbon.icon}
      {...destinationProps(path, carbon, currentPath)}
    >
      {carbon.label}
    </SideNavLink>
  );
};

export const NavSideItems = ({ routesInSideNav, currentPath }) => {
  const mainItems = routesInSideNav.filter(({ carbon }) => !carbon.sideNavBottom);
  const bottomItems = routesInSideNav.filter(({ carbon }) => carbon.sideNavBottom);

  return (
    <>
      {mainItems.map(({ path, carbon }) => (
        <span key={path ?? carbon.virtualPath ?? carbon.label}>
          {carbon.separator && <SideNavDivider />}
          <NavItem path={path} carbon={carbon} currentPath={currentPath} />
        </span>
      ))}
      {bottomItems.length > 0 && (
        <div className="cs--sidenav-bottom">
          <SideNavDivider />
          {bottomItems.map(({ path, carbon }) => (
            <NavItem
              key={path ?? carbon.virtualPath ?? carbon.label}
              path={path}
              carbon={carbon}
              currentPath={currentPath}
            />
          ))}
        </div>
      )}
    </>
  );
};
