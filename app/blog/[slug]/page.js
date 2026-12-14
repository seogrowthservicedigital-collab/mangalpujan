import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import MarkdownContent from '@/components/MarkdownContent';
import { getBlogBySlug, getPublishedBlogs } from '@/lib/blogStore';
import { SITE_INFO } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const post = await getBlogBySlug(params.slug);
  if (!post || post.status !== 'published') {
    return {
      title: 'Blog Post Not Found',
      robots: { index: false, follow: false },
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const url = `${SITE_INFO.siteUrl}/blog/${post.slug}`;
  const image = post.coverImage || SITE_INFO.ogImage;

  return {
    title,
    description,
    keywords: post.keywords?.length ? post.keywords : undefined,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      locale: 'hi_IN',
      url,
      siteName: `${SITE_INFO.brandEnglish} – ${SITE_INFO.tagline}`,
      title,
      description,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [post.author || SITE_INFO.brandEnglish],
      images: [{ url: image, width: 1200, height: 630, alt: post.coverAlt || title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const post = await getBlogBySlug(params.slug);
  if (!post || post.status !== 'published') {
    notFound();
  }

  const allPosts = await getPublishedBlogs();
  const related = allPosts.filter((p) => p.id !== post.id).slice(0, 3);
  const articleUrl = `${SITE_INFO.siteUrl}/blog/${post.slug}`;
  const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${post.title}\n${articleUrl}`
  )}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: post.coverImage || SITE_INFO.ogImage,
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: {
      '@type': 'Person',
      name: post.author || SITE_INFO.brandHindi,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_INFO.brandEnglish,
      url: SITE_INFO.siteUrl,
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        title={post.title}
        subtitle={`${post.category} · ${post.readTime || '4 min read'} · ${new Date(
          post.createdAt
        ).toLocaleDateString('hi-IN')}`}
      />

      <article className="section section-ivory">
        <div className="container blog-article-container">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
            <span>/</span>
            <span>{post.category}</span>
          </nav>

          {post.coverImage && (
            <figure className="blog-hero-figure">
              <img src={post.coverImage} alt={post.coverAlt || post.title} />
              {post.imageCredit && (
                <figcaption>
                  Photo:{' '}
                  {post.imageCreditUrl ? (
                    <a href={post.imageCreditUrl} target="_blank" rel="noopener noreferrer">
                      {post.imageCredit}
                    </a>
                  ) : (
                    post.imageCredit
                  )}{' '}
                  (Unsplash)
                </figcaption>
              )}
            </figure>
          )}

          <div className="blog-article-card">
            <MarkdownContent content={post.content} />

            <div className="blog-cta-box">
              <div>
                <h3>नि:शुल्क जन्म कुंडली परामर्श एवं पूजन बुकिंग</h3>
                <p>
                  उज्जैन में शास्त्रोक्त विधि से {post.category} एवं सभी वैदिक अनुष्ठान करवाने के
                  लिए संपर्क करें।
                </p>
              </div>
              <div className="btn-group" style={{ marginTop: 0 }}>
                <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                  Call Now
                </a>
                <Link href="/booking" className="btn btn-gold">
                  Book Puja
                </Link>
                <a
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ color: 'var(--ivory)', borderColor: 'var(--gold)' }}
                >
                  Share on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: '48px' }}>
              <h2 style={{ color: 'var(--maroon)', marginBottom: '20px' }}>अन्य उपयोगी लेख</h2>
              <div className="cards-grid-300">
                {related.map((item) => (
                  <article key={item.id} className="asym-card">
                    <div className="asym-card-body">
                      <div className="blog-card-meta">
                        <span>{item.category}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p className="card-desc-2line" style={{ marginTop: '8px' }}>
                        {item.excerpt}
                      </p>
                      <div className="card-btn-row">
                        <Link href={`/blog/${item.slug}`} className="btn btn-outline">
                          Read More
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
