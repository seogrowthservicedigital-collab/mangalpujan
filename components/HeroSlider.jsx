'use client';

import { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES, SITE_INFO } from '@/lib/data';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(0);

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
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="मुख्य बैनर स्लाइडर"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-slide ${idx === activeIndex ? 'active' : ''}`}
          aria-hidden={idx !== activeIndex}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            loading={idx === 0 ? undefined : 'lazy'}
          />
          <div className="hero-overlay">
            <div className="container hero-bottom-row">
              <div className="hero-text-col">
                {idx === 0 ? (
                  <h1>{slide.headline}</h1>
                ) : (
                  <p className="hero-headline">{slide.headline}</p>
                )}
                <a href={SITE_INFO.floatingCallHref} className="btn btn-gold">
                  Call Us: {SITE_INFO.phoneDisplay}
                </a>
              </div>

              <div className="hero-controls-col">
                <div className="hero-thumbs-desktop" role="tablist" aria-label="स्लाइड थंबनेल">
                  {HERO_SLIDES.map((s, thumbIdx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`hero-thumb-btn ${thumbIdx === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(thumbIdx)}
                      aria-label={`स्लाइड ${thumbIdx + 1}: ${s.headline}`}
                      aria-selected={thumbIdx === activeIndex}
                    >
                      <img src={s.image} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>

                <div className="hero-dots" role="tablist" aria-label="स्लाइड चुनें">
                  {HERO_SLIDES.map((s, dotIdx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`hero-dot ${dotIdx === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(dotIdx)}
                      aria-label={`स्लाइड ${dotIdx + 1}`}
                      aria-selected={dotIdx === activeIndex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="hero-arrow prev"
        onClick={goPrev}
        aria-label="पिछली स्लाइड"
      >
        ❮
      </button>
      <button
        type="button"
        className="hero-arrow next"
        onClick={goNext}
        aria-label="अगली स्लाइड"
      >
        ❯
      </button>
    </section>
  );
}
