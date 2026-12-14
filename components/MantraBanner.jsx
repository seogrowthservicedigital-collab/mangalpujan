'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MANTRA_SLIDES } from '@/lib/data';

export default function MantraBanner() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MANTRA_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const current = MANTRA_SLIDES[activeIdx];

  return (
    <section
      className="mantra-parallax-banner"
      style={{ backgroundImage: `url('${current.bgImage}')` }}
      aria-roledescription="carousel"
      aria-label="वैदिक मंत्र बैनर"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container mantra-banner-inner">
        <div key={current.id} className="mantra-fade-block">
          <blockquote className="mantra-banner-text">{current.mantra}</blockquote>
          <h2 className="mantra-banner-title">{current.title}</h2>
          <Link href={current.href} className="btn btn-gold">
            Read More
          </Link>
        </div>

        <div className="mantra-controls">
          <button
            type="button"
            className="mantra-nav-btn"
            onClick={() =>
              setActiveIdx((prev) => (prev - 1 + MANTRA_SLIDES.length) % MANTRA_SLIDES.length)
            }
            aria-label="पिछला मंत्र"
          >
            ❮
          </button>

          <div className="hero-dots" role="tablist" aria-label="मंत्र चुनें">
            {MANTRA_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`hero-dot ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={s.title}
                aria-selected={idx === activeIdx}
              />
            ))}
          </div>

          <button
            type="button"
            className="mantra-nav-btn"
            onClick={() => setActiveIdx((prev) => (prev + 1) % MANTRA_SLIDES.length)}
            aria-label="अगला मंत्र"
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
}
