import { getPublishedBlogs } from '@/lib/blogStore';
import { SITE_INFO } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = SITE_INFO.siteUrl;
  const lastModified = new Date();

  const staticRoutes = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/anushthan', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/booking', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/gallery', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/blog', changeFrequency: 'daily', priority: 0.85 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const posts = await getPublishedBlogs();
  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : lastModified,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...blogRoutes];
}
