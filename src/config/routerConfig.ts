
import React from 'react';
import LazyLoadError from '../components/LazyLoadError';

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
    title: 'Iva Rumora | Independent Strategic Product Consultant',
    description: 'I help organisations turn complex challenges and strategic ambitions into coherent digital products, operating models and actionable development strategies.',
    preload: true
  },
  {
    path: '/services',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Services')),
    title: 'Services | Iva Rumora',
    description: 'Product Strategy & Definition, Product Operating Models & Governance, and Strategic Product Advisory.'
  },
  {
    path: '/work',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Work')),
    title: 'Experience & Selected Work | Iva Rumora',
    description: 'Selected product strategy, operating model and advisory engagements across different domains.'
  },
  {
    path: '/about',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/About')),
    title: 'About | Iva Rumora',
    description: 'Independent strategic product consultant working across strategy, product, organisation and technology.'
  },
  {
    path: '/contact',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/ContactPage')),
    title: 'Discuss a project | Iva Rumora',
    description: 'Tell me about your organisation and the challenge you are working on.'
  },
  {
    path: '/privacy',
    component: createLazyComponentWithErrorHandler(() => import('../pages/practice/Privacy')),
    title: 'Privacy notice | Iva Rumora',
    description: 'How personal data is handled on this website.'
  }
];

/** Old URLs from the previous site. Vercel redirects them permanently (vercel.json); this map covers in-app navigation and local dev. */
export const legacyRedirects: Record<string, string> = {
  '/product-development': '/services#strategy',
  '/strategic-advisory': '/services#advisory',
  '/product-marketing-gtm': '/services',
  '/about-us': '/about',
  '/startup-health': '/',
  '/v2': '/',
  '/classic': '/',
};
