import { SITE_INFO } from '@/lib/data';

/**
 * Build consistent Next.js page metadata with canonical URL, Open Graph, and Twitter tags.
 */
export function createPageMetadata({
  title,
  description,
  path = '/',
  image = SITE_INFO.ogImage,
}) {
  const displayTitle = typeof title === 'object' ? title.absolute : title;
  const fullUrl = `${SITE_INFO.siteUrl}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'hi_IN',
      url: fullUrl,
      siteName: `${SITE_INFO.brandEnglish} – ${SITE_INFO.tagline}`,
      title: displayTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: displayTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description,
      images: [image],
    },
  };
}
