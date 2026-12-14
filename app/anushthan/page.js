import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { ANUSHTHAN_LIST, IMG_BASE, SITE_INFO } from '@/lib/data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Vedic Anushthan – Mangal Bhat, Kalsarp & Rudrabhishek',
  description:
    'मंगल भात पूजा, कालसर्प दोष, महामृत्युंजय जाप, रुद्राभिषेक पूजा, नवग्रह जाप, नवचंडी/सतचंडी एवं बगलामुखी अनुष्ठान उज्जैन।',
  path: '/anushthan',
  image: `${IMG_BASE}mangal.jpg`,
});

export default function AnushthanPage() {
  return (
    <>
      <PageHeader
        title="वैदिक अनुष्ठान"
        subtitle="उज्जैन में शास्त्रानुसार पूर्ण विधि-विधान से संपन्न कराए जाने वाले प्रमुख पूजन"
      />

      {ANUSHTHAN_LIST.map((item, idx) => (
        <section
          key={item.id}
          id={item.id}
          className={`section ${idx % 2 === 0 ? 'section-ivory' : 'section-paper'}`}
        >
          <div className="container">
            <div className={`anushthan-zig ${idx % 2 === 1 ? 'flipped' : ''}`}>
              <div className="anushthan-zig-media">
                {item.image ? (
                  <img src={item.image} alt={item.alt} loading="lazy" />
                ) : (
                  <div className="om-maroon-box" aria-label={item.nameHi}>
                    ॐ
                  </div>
                )}
              </div>

              <div className="anushthan-zig-text">
                {item.introTag && (
                  <p style={{ color: 'var(--saffron)', fontWeight: 700, marginBottom: '4px' }}>
                    {item.introTag}
                  </p>
                )}
                <h2>{item.nameHi}</h2>
                <p className="anushthan-en-label">{item.nameEn}</p>
                <p>{item.detail}</p>

                {item.mantra && (
                  <blockquote className="shlok-blockquote">{item.mantra}</blockquote>
                )}

                {item.shloka && (
                  <blockquote className="shlok-blockquote">{item.shloka}</blockquote>
                )}

                <ul className="anushthan-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="card-btn-row">
                  <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                    Call Now
                  </a>
                  <Link
                    href={`/booking?puja=${encodeURIComponent(item.nameHi)}`}
                    className="btn btn-outline"
                  >
                    Booking
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
