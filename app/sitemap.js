import { SITE_INFO } from '@/lib/data';

export default function sitemap() {
  const baseUrl = SITE_INFO.siteUrl;
  const lastModified = new Date();

  const routes = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/anushthan', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/booking', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/gallery', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
