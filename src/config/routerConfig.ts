
import React from 'react';
import LazyLoadError from '../components/LazyLoadError';
import { pageSeo } from '../content/seo';

export interface RouteConfig {
  path: string;
  component: React.LazyExoticComponent<React.ComponentType<any>>;
  title: string;
  description?: string;
  keywords?: string[];
  preload?: boolean;
  guards?: RouteGuard[];
}

export interface RouteGuard {
  name: string;
  check: () => boolean | Promise<boolean>;
  redirect?: string;
}

const createLazyComponentWithErrorHandler = (importFn: () => Promise<any>) => {
  return React.lazy(() => 
    importFn().catch(() => ({ 
      default: () => React.createElement(LazyLoadError) 
    }))
  );
};

export const routeConfig: RouteConfig[] = [
  {
    path: '/',
    component: React.lazy(() => import('../pages/practice/Home')),
    title: pageSeo['/'].title,
    description: pageSeo['/'].description,
    preload: true
  },
  {
    path: '/services',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Services')),
    title: pageSeo['/services'].title,
    description: pageSeo['/services'].description
  },
  {
    path: '/work',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Work')),
    title: pageSeo['/work'].title,
    description: pageSeo['/work'].description
  },
  {
    path: '/about',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/About')),
    title: pageSeo['/about'].title,
    description: pageSeo['/about'].description
  },
  {
    path: '/about/startup-health',
    component: createLazyComponentWithErrorHandler(() => import('../pages/StartupHealth')),
    title: pageSeo['/about/startup-health'].title,
    description: pageSeo['/about/startup-health'].description
  },
  {
    path: '/contact',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/ContactPage')),
    title: pageSeo['/contact'].title,
    description: pageSeo['/contact'].description
  },
  {
    path: '/privacy',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Privacy')),
    title: pageSeo['/privacy'].title,
    description: pageSeo['/privacy'].description
  }
];

/** Old URLs from the previous site. Vercel redirects them permanently (vercel.json); this map covers in-app navigation and local dev. */
export const legacyRedirects: Record<string, string> = {
  '/product-development': '/services#inception-design',
  '/strategic-advisory': '/services#advisory',
  '/product-marketing-gtm': '/services',
  '/about-us': '/about',
  '/startup-health': '/about/startup-health',
  '/v2': '/',
  '/classic': '/',
};
