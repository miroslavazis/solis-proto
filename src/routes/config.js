/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */
import {
  Home,
  Network_4,
  TableSplit,
  Sql,
  RecentlyViewed,
  UserAccess,
  Finance,
  Settings,
  Information,
  DocumentBlank,
  Api,
  Idea,
  Help,
} from '@carbon/icons-react';
import Dashboard from '../pages/dashboard/Dashboard';
import NotFound from '../pages/not-found/NotFound';
import Placeholder from '../pages/placeholder/Placeholder';
import Welcome from '../pages/welcome/Welcome';

// type carbonRouteType = {
//   virtualPath: string; // related to path, used for arranging Carbon menu when no path exists
//   label: string;
//   inHeader?: boolean;
//   inSideNav?: boolean;
//   separator?: boolean;
//   icon?: CarbonIconType;
//   subMenu?: routesType[];
//   inSubMenu?: boolean;
//   href?: string,
// };

// type routesType = {
//   path: string;
//   index?: boolean;
//   element?: ({ usingOutlet }: { usingOutlet?: boolean }) => JSX.Element;
//   status?: number;
//   carbon?: carbonRouteType;
// };

export const routes = [
  {
    index: true,
    path: '/',
    element: Welcome,
  },
  {
    path: '/dashboard',
    element: Dashboard,
    carbon: {
      label: 'Dashboard',
      inHeader: true,
    },
  },
  {
    path: '/dashboard/:id',
    element: Dashboard,
  },
  {
    path: '/link-1',
    element: Placeholder,
    carbon: {
      label: 'Link 1',
      inHeader: true,
    },
  },
  {
    path: '/link-2',
    element: Placeholder,
    carbon: {
      label: 'Link 2',
      inHeader: true,
    },
  },
  {
    path: '/link-3',
    element: Placeholder,
    carbon: {
      label: 'Link 3',
      inHeader: true,
    },
  },
  {
    path: '/link-4',
    carbon: {
      label: 'Link 4',
      inHeader: true,
    },
  },
  {
    path: '/link-4/sub-link-1',
    element: Placeholder,
    carbon: {
      label: 'Sub-link 1',
    },
  },
  {
    path: '/link-4/sub-link-2',
    element: Placeholder,
    carbon: {
      label: 'Sub-link 2',
    },
  },
  {
    path: '/link-4/sub-link-3',
    element: Placeholder,
    carbon: {
      label: 'Sub-link 3',
    },
  },
  // ── watsonx.data side nav ────────────────────────────────────────────────
  {
    path: '/',
    carbon: {
      inSideNav: true,
      label: 'Home',
      icon: Home,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-infra',
      inSideNav: true,
      label: 'Infrastructure manager',
      icon: Network_4,
      href: '#',
      separator: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-data',
      inSideNav: true,
      label: 'Data manager',
      icon: TableSplit,
      href: '#',
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-query',
      inSideNav: true,
      label: 'Query workspace',
      icon: Sql,
      href: '#',
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-history',
      inSideNav: true,
      label: 'Query history',
      icon: RecentlyViewed,
      href: '#',
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-access',
      inSideNav: true,
      label: 'Access control',
      icon: UserAccess,
      href: '#',
      separator: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-billing',
      inSideNav: true,
      label: 'Billing and usage',
      icon: Finance,
      href: '#',
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-config',
      inSideNav: true,
      label: 'Configurations',
      icon: Settings,
      href: '#',
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-instance',
      inSideNav: true,
      label: 'Instance details',
      icon: Information,
      href: '#',
      sideNavBottom: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-docs',
      inSideNav: true,
      label: 'Documentation',
      icon: DocumentBlank,
      href: '#',
      sideNavBottom: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-api',
      inSideNav: true,
      label: 'API docs',
      icon: Api,
      href: '#',
      sideNavBottom: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-requests',
      inSideNav: true,
      label: 'Requests',
      icon: Idea,
      href: '#',
      sideNavBottom: true,
    },
  },
  {
    carbon: {
      virtualPath: '/wxd-support',
      inSideNav: true,
      label: 'Support',
      icon: Help,
      href: '#',
      sideNavBottom: true,
    },
  },

  {
    path: '*',
    element: NotFound,
    status: 404,
  },
];

// The routes config is a flat structure defined for use with react-router.
// Here we organize the routes into a hierarchy for use by the Carbon header and sidenav
// NOTE: The routes are processed outside of a component as they are not dynamic.
const routesProcessed = routes.map((route) => {
  if (!route.carbon) {
    return route;
  }

  const path = route.path || route.carbon.virtualPath;

  const subMenu = routes.filter((subRoute) => {
    // Only include routes with carbon config in navigation menus
    if (!subRoute.carbon) return false;

    const subPath = subRoute.path || subRoute.carbon.virtualPath;
    const childPath = new RegExp(`^${path}/[^/]+$`); // match direct parent only

    return !route.index && subPath && childPath.test(subPath);
  });

  if (subMenu && subMenu.length > 0) {
    // add sub menu to parent
    route.carbon.subMenu = subMenu;

    // mark child as in sub menu
    subMenu.forEach((menu) => {
      const subPath = menu.path || menu.carbon.virtualPath;
      // Carbon should never be blank
      menu.carbon = menu.carbon || { label: subPath };
      menu.carbon.inSubMenu = true;
    });
  }

  return route;
});

export const routesInHeader = routesProcessed.filter(
  (route) => route.carbon && route.carbon.inHeader && !route.carbon.inSubMenu,
);

export const routesInSideNav = routesProcessed.filter(
  (route) => route.carbon && route.carbon.inSideNav && !route.carbon.inSubMenu,
);
