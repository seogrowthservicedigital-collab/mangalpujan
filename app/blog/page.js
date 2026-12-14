import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { getPublishedBlogs } from '@/lib/blogStore';
import { createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = createPageMetadata({
  title: 'Vedic Blog – Mangal Bhat, Kalsarp & Ujjain Guides',
  description:
    'उज्जैन में मंगल भात पूजन, कालसर्प दोष निवारण, महामृत्युंजय जाप, रुद्राभिषेक एवं वैदिक अनुष्ठानों से जुड़े ज्ञानवर्धक लेख पढ़ें।',
  path: '/blog',
});

export default async function BlogPage({ searchParams }) {
  const posts = await getPublishedBlogs();
  const activeCategory = String(searchParams?.category || '').trim();
  const categories = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
  const visiblePosts = activeCategory
    ? posts.filter((p) => p.category === activeCategory)
    : posts;

  return (
    <>
      <PageHeader
        title="वैदिक ज्ञान ब्लॉग"
        subtitle="उज्जैन के प्रमुख अनुष्ठानों, शुभ मुहूर्त एवं ज्योतिषीय मार्गदर्शन पर विशेष लेख"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="section-head">
            <h2>नवीनतम लेख</h2>
            <SectionDivider />
          </div>

          {categories.length > 0 && (
            <div className="blog-filter-row" aria-label="ब्लॉग श्रेणी चुनें">
              <Link
                href="/blog"
                className={`blog-filter-pill ${!activeCategory ? 'active' : ''}`}
              >
                सभी लेख
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className={`blog-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}

          {visiblePosts.length === 0 ? (
            <div className="booking-form-card" style={{ textAlign: 'center' }}>
              <p style={{ margin: '0 auto' }}>अभी इस श्रेणी में कोई प्रकाशित लेख उपलब्ध नहीं है।</p>
            </div>
          ) : (
            <div className="cards-grid-300">
              {visiblePosts.map((post) => (
                <article key={post.id} className="asym-card">
                  <div className="asym-card-img">
                    {post.coverImage ? (
                      <img
                        src={post.coverImage}
                        alt={post.coverAlt || post.title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="om-maroon-box" aria-label={post.title}>
                        ॐ
                      </div>
                    )}
                  </div>
                  <div className="asym-card-body">
                    <div className="blog-card-meta">
                      <span>{post.category}</span>
                      <span>·</span>
                      <span>{post.readTime || '4 min read'}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p className="card-desc-2line" style={{ marginTop: '8px' }}>
                      {post.excerpt}
                    </p>
                    <div className="card-btn-row">
                      <Link href={`/blog/${post.slug}`} className="btn btn-outline">
                        Read More
                      </Link>
                      <Link href="/booking" className="btn btn-saffron">
                        Book Puja
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
