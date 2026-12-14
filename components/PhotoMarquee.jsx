'use client';

import { useState, useEffect, useCallback } from 'react';
import { GALLERY_PHOTOS } from '@/lib/data';

export default function PhotoMarquee() {
  const [activeIdx, setActiveIdx] = useState(null);
  const rowTwoPhotos = [...GALLERY_PHOTOS].reverse();

  const close = useCallback(() => setActiveIdx(null), []);

  const prev = useCallback(() => {
    setActiveIdx((i) =>
      i === null ? null : (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const next = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i + 1) % GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, close, prev, next]);

  return (
    <>
      <div className="marquee-rows" aria-label="पूजन फोटो झलकियाँ">
        {/* Row 1: Scroll Left */}
        <div className="marquee-row">
          <div className="marquee-track marquee-left">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                {GALLERY_PHOTOS.map((photo, idx) => (
                  <button
                    key={`r1-${dup}-${photo.id}`}
                    type="button"
                    className="marquee-photo-btn"
                    tabIndex={dup === 1 ? -1 : 0}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`फोटो देखें: ${photo.alt}`}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scroll Right */}
        <div className="marquee-row">
          <div className="marquee-track marquee-right">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                {rowTwoPhotos.map((photo) => {
                  const origIdx = GALLERY_PHOTOS.findIndex((p) => p.id === photo.id);
                  return (
                    <button
                      key={`r2-${dup}-${photo.id}`}
                      type="button"
                      className="marquee-photo-btn"
                      tabIndex={dup === 1 ? -1 : 0}
                      onClick={() => setActiveIdx(origIdx)}
                      aria-label={`फोटो देखें: ${photo.alt}`}
                    >
                      <img src={photo.src} alt={photo.alt} loading="lazy" />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeIdx !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="फोटो प्रीव्यू"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lightbox-frame">
            <button
              type="button"
              className="lb-close"
              onClick={close}
              aria-label="बंद करें"
            >
              ✕
            </button>
            <button
              type="button"
              className="lb-nav prev"
              onClick={prev}
              aria-label="पिछली फोटो"
            >
              ❮
            </button>
            <img src={GALLERY_PHOTOS[activeIdx].src} alt={GALLERY_PHOTOS[activeIdx].alt} />
            <button
              type="button"
              className="lb-nav next"
              onClick={next}
              aria-label="अगली फोटो"
            >
              ❯
            </button>
            <p className="lightbox-caption">
              {GALLERY_PHOTOS[activeIdx].alt} ({activeIdx + 1} / {GALLERY_PHOTOS.length})
            </p>
          </div>
        </div>
      )}
    </>
  );
}
