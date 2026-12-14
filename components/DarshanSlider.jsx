'use client';

import { useRef, useState, useEffect } from 'react';

export default function DarshanSlider({ places }) {
  const trackRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    el.scrollTo({ left: el.children[idx].offsetLeft, behavior: 'smooth' });
    setActiveDot(idx);
  };

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => {
      const next = (activeDot + 1) % places.length;
      scrollToIndex(next);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeDot, paused, reducedMotion, places.length]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const cardW = el.children[0].getBoundingClientRect().width + 20;
    if (cardW > 0) {
      const idx = Math.min(
        places.length - 1,
        Math.max(0, Math.round(el.scrollLeft / cardW))
      );
      setActiveDot(idx);
    }
  };

  return (
    <div
      className="snap-carousel-shell"
      aria-roledescription="carousel"
      aria-label="उज्जैन दर्शन स्लाइडर"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button
        type="button"
        className="snap-arrow prev"
        onClick={() => scrollToIndex((activeDot - 1 + places.length) % places.length)}
        aria-label="पिछला तीर्थ"
      >
        ❮
      </button>

      <div
        className="snap-track darshan-snap-track"
        ref={trackRef}
        onScroll={handleScroll}
      >
        {places.map((place) => (
          <article key={place.id} className="darshan-arch-slide">
            <div className="darshan-arch-top">
              <img src={place.image} alt={place.alt} loading="lazy" />
            </div>
            <div className="darshan-arch-caption">
              <h3>{place.name}</h3>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="snap-arrow next"
        onClick={() => scrollToIndex((activeDot + 1) % places.length)}
        aria-label="अगला तीर्थ"
      >
        ❯
      </button>

      <div className="snap-dots" role="tablist" aria-label="तीर्थ स्थल चुनें">
        {places.map((place, idx) => (
          <button
            key={place.id}
            type="button"
            className={`snap-dot darshan-dot ${idx === activeDot ? 'active' : ''}`}
            onClick={() => scrollToIndex(idx)}
            aria-label={place.name}
            aria-selected={idx === activeDot}
          />
        ))}
      </div>
    </div>
  );
}
