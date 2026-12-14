'use client';

import { useState, useEffect, useCallback } from 'react';

export default function Lightbox({ photos }) {
  const [activeIdx, setActiveIdx] = useState(null);

  const close = useCallback(() => setActiveIdx(null), []);

  const prev = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const next = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i + 1) % photos.length));
  }, [photos.length]);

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
      <div className="gallery-square-grid">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            className="gallery-square-btn"
            onClick={() => setActiveIdx(idx)}
            aria-label={`फोटो देखें: ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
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
            <img src={photos[activeIdx].src} alt={photos[activeIdx].alt} />
            <button
              type="button"
              className="lb-nav next"
              onClick={next}
              aria-label="अगली फोटो"
            >
              ❯
            </button>
            <p className="lightbox-caption">
              {photos[activeIdx].alt} ({activeIdx + 1} / {photos.length})
            </p>
          </div>
        </div>
      )}
    </>
  );
}
