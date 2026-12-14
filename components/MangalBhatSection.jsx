import Link from 'next/link';
import SectionDivider from '@/components/SectionDivider';
import { ABOUT_CONTENT, MANGAL_BHAT_DATA, SITE_INFO } from '@/lib/data';

function BeliefIcon({ index }) {
  if (index === 0) {
    // Diamond
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 3l8 9-8 9-8-9 8-9z" />
      </svg>
    );
  }
  if (index === 1) {
    // Heart-crack
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />
        <path d="M12 8l-1.5 3.5L13 14l-1 4" />
      </svg>
    );
  }
  if (index === 2) {
    // People
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <circle cx="16.5" cy="9.5" r="2.5" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
        <path d="M14 19a4 4 0 0 1 6.5-2.5" />
      </svg>
    );
  }
  // Flame
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3c2.5 3 5 5.6 5 9.2a5 5 0 1 1-10 0c0-2.4 1.3-4.6 3-6.5.2 1.6 1 2.7 2 3.3 0-2.2 0-4.2 0-6z" />
    </svg>
  );
}

function RemedyIcon({ index }) {
  if (index === 0) {
    // Diya / Kalash
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 4c1.3 2 2 3.4 2 4.6a2 2 0 1 1-4 0c0-1.2.7-2.6 2-4.6z" />
        <path d="M4 13h16c-.6 3.5-3.6 6-8 6s-7.4-2.5-8-6z" />
      </svg>
    );
  }
  if (index === 1) {
    // Temple / Shiv Puja
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 3v18M7 6v4a5 5 0 0 0 10 0V6" />
        <path d="M8 21h8" />
      </svg>
    );
  }
  if (index === 2) {
    // Mantra / Mala
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="5" r="1.2" />
        <circle cx="19" cy="12" r="1.2" />
        <circle cx="12" cy="19" r="1.2" />
        <circle cx="5" cy="12" r="1.2" />
      </svg>
    );
  }
  // Daan-Punya
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 5l2 4.2 4.6.6-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6L5.4 9.8 10 9.2 12 5z" />
    </svg>
  );
}

export default function MangalBhatSection() {
  const fullText = MANGAL_BHAT_DATA.whatIsText;
  const splitIdx = fullText.indexOf('।');
  const leadSentence = splitIdx !== -1 ? fullText.slice(0, splitIdx + 1) : fullText;
  const restText = splitIdx !== -1 ? fullText.slice(splitIdx + 1).trim() : '';

  const images = MANGAL_BHAT_DATA.collageImages;
  const badgeCounter = ABOUT_CONTENT.counters[1]; // "11354+ Pujan Done"

  return (
    <section className="mangal-redesign-section" aria-labelledby="mangal-bhat-heading">
      <div className="container mangal-redesign-container">
        {/* 1. Centered Header Block */}
        <header className="mangal-header-block">
          <h2 id="mangal-bhat-heading">{MANGAL_BHAT_DATA.welcomeHeading}</h2>
          <SectionDivider />
        </header>

        {/* 2. Two-Column Grid (Left Content Stack / Right Staggered Mosaic) */}
        <div className="mangal-grid-2col">
          {/* LEFT – Content Cards */}
          <div className="mangal-content-stack">
            {/* a) What is Mangal Bhat Pujan card */}
            <article className="mangal-dark-card">
              <h3>{MANGAL_BHAT_DATA.whatIsTitle}</h3>
              <p className="mangal-lead-sentence">{leadSentence}</p>
              {restText && <p className="mangal-body-sentence">{restText}</p>}
            </article>

            {/* b) Note box with ⓘ icon */}
            <div className="mangal-note-banner" role="note">
              <span className="mangal-note-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 10v6M12 7h.01" />
                </svg>
              </span>
              <p>{MANGAL_BHAT_DATA.noteText}</p>
            </div>

            {/* c) Two side-by-side cards: Beliefs & Remedies */}
            <div className="mangal-pair-grid">
              <article className="mangal-dark-card">
                <h3>{MANGAL_BHAT_DATA.beliefsTitle}</h3>
                <ul className="mangal-icon-rows">
                  {MANGAL_BHAT_DATA.beliefs.map((item, idx) => (
                    <li key={item}>
                      <span className="mangal-row-icon">
                        <BeliefIcon index={idx} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="mangal-dark-card">
                <h3>{MANGAL_BHAT_DATA.remediesTitle}</h3>
                <ul className="mangal-icon-rows">
                  {MANGAL_BHAT_DATA.remedies.map((item, idx) => (
                    <li key={item}>
                      <span className="mangal-row-icon">
                        <RemedyIcon index={idx} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            {/* d) CTA Bar */}
            <div className="mangal-cta-bar">
              <p>{MANGAL_BHAT_DATA.remedyClosing}</p>
              <div className="mangal-cta-buttons">
                <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                  Call Now
                </a>
                <Link href="/booking" className="btn mangal-gold-outline-btn">
                  Booking
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT – Staggered Image Mosaic (Sticky on desktop, First on mobile) */}
          <div className="mangal-mosaic-column">
            <div className="mangal-mosaic-wrap">
              <div className="mangal-offset-frame" aria-hidden="true" />
              <div className="mangal-stagger-grid">
                <div className="mangal-tile tile-tall-arch">
                  <img
                    src={images[0].src}
                    alt={images[0].alt}
                    loading="lazy"
                  />
                </div>

                <div className="mangal-tile tile-small-top">
                  <img
                    src={images[1].src}
                    alt={images[1].alt}
                    loading="lazy"
                  />
                </div>

                <div className="mangal-tile tile-small-bottom">
                  <img
                    src={images[2].src}
                    alt={images[2].alt}
                    loading="lazy"
                  />
                </div>

                <div className="mangal-tile tile-wide-bottom">
                  <img
                    src={images[3].src}
                    alt={images[3].alt}
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="mangal-floating-badge">
                {badgeCounter.value}
                {badgeCounter.suffix} {badgeCounter.label}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
