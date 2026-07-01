import type { MetadataRoute } from 'next';

import { departmentCards, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    '/',
    '/services',
    '/doctors',
    '/departments',
    '/contact',
    ...departmentCards.map((department) => `/departments/${department.slug}`),
  ];

  return routes.map((route) => ({
    url: `${site.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));
}
