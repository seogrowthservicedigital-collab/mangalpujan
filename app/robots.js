import { SITE_INFO } from '@/lib/data';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${SITE_INFO.siteUrl}/sitemap.xml`,
    host: SITE_INFO.siteUrl,
  };
}
