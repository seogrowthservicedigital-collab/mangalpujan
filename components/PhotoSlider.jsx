'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { SLIDER_PHOTOS } from '@/lib/data';

export default function PhotoSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(0);
  const total = SLIDER_PHOTOS.length;

  const goPrev = useCallback(() => {
    setActiveIdx((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIdx((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false);
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, goPrev, goNext]);

  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <>
      <div
        className="coverflow-shell"
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        aria-roledescription="carousel"
        aria-label="पूजन की झलकियाँ फोटो स्लाइडर"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 45) {
            if (diff > 0) goNext();
            else goPrev();
          }
        }}
      >
        <div className="coverflow-stage">
          <button
            type="button"
            className="coverflow-side left"
            onClick={goPrev}
            aria-label={`पिछली झलक: ${SLIDER_PHOTOS[prevIdx].alt}`}
          >
            <img src={SLIDER_PHOTOS[prevIdx].src} alt={SLIDER_PHOTOS[prevIdx].alt} loading="lazy" />
          </button>

          <button
            type="button"
            className="coverflow-center"
            onClick={() => setLightboxOpen(true)}
            aria-label={`बड़ी फोटो देखें: ${SLIDER_PHOTOS[activeIdx].alt}`}
          >
            <img
              src={SLIDER_PHOTOS[activeIdx].src}
              alt={SLIDER_PHOTOS[activeIdx].alt}
              loading="lazy"
            />
          </button>

          <button
            type="button"
            className="coverflow-side right"
            onClick={goNext}
            aria-label={`अगली झलक: ${SLIDER_PHOTOS[nextIdx].alt}`}
          >
            <img src={SLIDER_PHOTOS[nextIdx].src} alt={SLIDER_PHOTOS[nextIdx].alt} loading="lazy" />
          </button>

          <button
            type="button"
            className="snap-arrow prev"
            onClick={goPrev}
            aria-label="पिछली फोटो"
          >
            ❮
          </button>
          <button
            type="button"
            className="snap-arrow next"
            onClick={goNext}
            aria-label="अगली फोटो"
          >
            ❯
          </button>
        </div>

        {/* Thumbnails Strip */}
        <div className="coverflow-thumbs" role="tablist" aria-label="फोटो थंबनेल">
          {SLIDER_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className={`coverflow-thumb ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`फोटो ${idx + 1}: ${photo.alt}`}
              aria-selected={idx === activeIdx}
            >
              <img src={photo.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="फोटो लाइटबॉक्स"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="lightbox-frame">
            <button
              type="button"
              className="lb-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="बंद करें"
            >
              ✕
            </button>
            <button
              type="button"
              className="lb-nav prev"
              onClick={goPrev}
              aria-label="पिछली फोटो"
            >
              ❮
            </button>
            <img
              src={SLIDER_PHOTOS[activeIdx].src}
              alt={SLIDER_PHOTOS[activeIdx].alt}
            />
            <button
              type="button"
              className="lb-nav next"
              onClick={goNext}
              aria-label="अगली फोटो"
            >
              ❯
            </button>
            <p className="lightbox-caption">
              {SLIDER_PHOTOS[activeIdx].alt} ({activeIdx + 1} / {total})
            </p>
          </div>
        </div>
      )}
    </>
  );
}
