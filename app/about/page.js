import PageHeader from '@/components/PageHeader';
import Counter from '@/components/Counter';
import MangalBhatSection from '@/components/MangalBhatSection';
import SectionDivider from '@/components/SectionDivider';
import { ABOUT_CONTENT } from '@/lib/data';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About Us – Vedic Acharya Ujjain',
  description:
    'पंडित लोकेश शुक्ल उज्जैन – धार्मिक अनुष्ठानों में बाल्यकाल से रुचि, 10 वर्षों का अनुभव, नि:शुल्क जन्म कुंडली एवं ज्योतिष शास्त्र का पूर्ण ज्ञान।',
  path: '/about',
  image: ABOUT_CONTENT.panditImage,
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="हमारे बारे में"
        subtitle="उज्जैन के विद्वान वैदिक आचार्य पंडित लोकेश शुक्ल का परिचय"
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="two-col">
            <div className="pandit-arch">
              <img
                src={ABOUT_CONTENT.panditImage}
                alt={ABOUT_CONTENT.panditImageAlt}
                loading="lazy"
              />
            </div>

            <div className="intro-col">
              <h2>{ABOUT_CONTENT.heading}</h2>
              <p style={{ marginBottom: '16px' }}>{ABOUT_CONTENT.aboutParagraph}</p>
              <p style={{ color: 'var(--maroon)', fontWeight: 600 }}>
                {ABOUT_CONTENT.experienceLine}
              </p>

              <Counter />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="section-head">
            <h2>हमारी विशेषताएँ</h2>
            <SectionDivider />
          </div>

          <div className="features-about-grid">
            {ABOUT_CONTENT.features.map((feat) => (
              <div key={feat} className="feature-box">
                <span aria-hidden="true">◆</span>
                <p>{feat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MangalBhatSection paperBg={false} />
    </>
  );
}
