import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import Ticker from '@/components/Ticker';
import Counter from '@/components/Counter';
import QuickBooking from '@/components/QuickBooking';
import MangalBhatSection from '@/components/MangalBhatSection';
import SectionDivider from '@/components/SectionDivider';
import { AnushthanCarousel, VideoCarousel } from '@/components/Carousel';
import MantraBanner from '@/components/MantraBanner';
import PhotoSlider from '@/components/PhotoSlider';
import PhotoMarquee from '@/components/PhotoMarquee';
import DarshanSlider from '@/components/DarshanSlider';
import {
  ABOUT_CONTENT,
  ANUSHTHAN_LIST,
  PUJAN_VIDEOS,
  SITE_INFO,
  UJJAIN_DARSHAN,
} from '@/lib/data';

import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: { absolute: 'Pandit Lokesh Shukl | Mangal Bhat Pujan Ujjain' },
  description:
    'उज्जैन में पंडित लोकेश शुक्ल द्वारा मंगल भात पूजन, कालसर्प दोष निवारण, महामृत्युंजय जाप, रुद्राभिषेक, नवग्रह शांति एवं नि:शुल्क जन्म कुंडली परामर्श।',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Slider (5 Slides) */}
      <HeroSlider />

      {/* 2. Puja Ticker */}
      <Ticker />

      {/* 3. Intro + Trust Counter Ribbon */}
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
              <p>{ABOUT_CONTENT.aboutParagraph}</p>

              <Counter />

              <ul className="diamond-list">
                {ABOUT_CONTENT.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <Link href="/about" className="btn btn-maroon">
                पूरा परिचय पढ़ें
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quick Booking Strip */}
      <QuickBooking />

      {/* 5. Mangal Bhat Pujan */}
      <MangalBhatSection />

      {/* 6. Anushthan Horizontal Carousel */}
      <section className="section section-paper">
        <div className="container">
          <div className="section-head">
            <h2>प्रमुख वैदिक अनुष्ठान</h2>
            <SectionDivider />
            <p>उज्जैन में शास्त्रोक्त विधि-विधान से संपन्न कराए जाने वाले अनुष्ठान</p>
          </div>

          <AnushthanCarousel items={ANUSHTHAN_LIST} />

          <div className="center-action">
            <Link href="/anushthan" className="btn btn-maroon">
              सभी अनुष्ठान देखें
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Mantra Parallax Banner (2 Slides) */}
      <MantraBanner />

      {/* 8. पूजन की झलकियाँ (Big Coverflow Photo Slider) */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-head">
            <h2>पूजन की झलकियाँ</h2>
            <SectionDivider />
            <p>वैदिक अनुष्ठानों एवं यजमानों की पावन झलकियाँ</p>
          </div>

          <PhotoSlider />

          <div className="center-action">
            <Link href="/gallery" className="btn btn-outline">
              पूरी गैलरी व वीडियो
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Two-Row Opposite Photo Marquee */}
      <section className="section section-paper" aria-label="फोटो गैलरी पट्टी">
        <div className="container">
          <div className="section-head">
            <h2>पूजन गैलरी</h2>
            <SectionDivider />
          </div>
        </div>
        <PhotoMarquee />
      </section>

      {/* 10. Pujan Video Carousel (v1-v8) */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-head">
            <h2>पूजन वीडियो</h2>
            <SectionDivider />
            <p>उज्जैन में संपन्न होने वाले वैदिक पूजन एवं अभिषेक</p>
          </div>

          <VideoCarousel videos={PUJAN_VIDEOS} />
        </div>
      </section>

      {/* 11. Ujjain Darshan Slider (p1 bg + 80% maroon overlay) */}
      <section className="section darshan-slider-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <h2>उज्जैन दर्शन</h2>
            <SectionDivider />
            <p>उज्जैन के प्रमुख पावन मंदिर एवं दर्शनीय तीर्थ स्थल</p>
          </div>

          <DarshanSlider places={UJJAIN_DARSHAN} />
        </div>
      </section>

      {/* 12. Mini Contact & Final Saffron CTA Band */}
      <section className="section section-paper">
        <div className="container">
          <div className="mini-contact-row">
            <div>
              <h2 style={{ color: 'var(--maroon)', marginBottom: '8px' }}>
                {ABOUT_CONTENT.heading}
              </h2>
              <p>{SITE_INFO.workingAddress}</p>
              <p>
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> |{' '}
                <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneFooter}</a>
              </p>
            </div>
            <div className="btn-group" style={{ marginTop: 0 }}>
              <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                Call Now
              </a>
              <Link href="/booking" className="btn btn-outline">
                Booking
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="saffron-band" aria-label="ऑनलाइन पूजन बुकिंग">
        <p>{ABOUT_CONTENT.bannerText}</p>
      </section>
    </>
  );
}
