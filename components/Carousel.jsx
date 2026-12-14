'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { SITE_INFO } from '@/lib/data';

export function AnushthanCarousel({ items }) {
  const trackRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToDot = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[idx];
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
      setActiveDot(idx);
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.children.length) return;
    const cardW = el.children[0].getBoundingClientRect().width + 20;
    if (cardW > 0) {
      const idx = Math.min(
        items.length - 1,
        Math.max(0, Math.round(el.scrollLeft / cardW))
      );
      setActiveDot(idx);
    }
  };

  return (
    <div
      className="snap-carousel-shell"
      aria-roledescription="carousel"
      aria-label="वैदिक अनुष्ठान स्लाइडर"
    >
      <button
        type="button"
        className="snap-arrow prev"
        onClick={() => scrollByCard(-1)}
        aria-label="पिछले अनुष्ठान"
      >
        ❮
      </button>

      <div
        className="snap-track anushthan-snap-track"
        ref={trackRef}
        onScroll={handleScroll}
      >
        {items.map((item) => (
          <article key={item.id} className="asym-card snap-anushthan-card">
            <div className="asym-card-img">
              {item.image ? (
                <img src={item.image} alt={item.alt} loading="lazy" />
              ) : (
                <div className="om-maroon-box" aria-label={item.nameHi}>
                  ॐ
                </div>
              )}
            </div>
            <div className="asym-card-body">
              <h3>{item.nameHi}</h3>
              <p className="card-en-sub">{item.nameEn}</p>
              <p className="card-desc-2line">{item.shortDesc}</p>
              <div className="card-btn-row">
                <Link href={`/anushthan#${item.id}`} className="btn btn-outline">
                  Read More
                </Link>
                <a href={SITE_INFO.floatingCallHref} className="btn btn-saffron">
                  Call Now
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="snap-arrow next"
        onClick={() => scrollByCard(1)}
        aria-label="अगले अनुष्ठान"
      >
        ❯
      </button>

      <div className="snap-dots" role="tablist" aria-label="अनुष्ठान पेजिनेशन">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`snap-dot ${idx === activeDot ? 'active' : ''}`}
            onClick={() => scrollToDot(idx)}
            aria-label={`अनुष्ठान ${idx + 1}: ${item.nameHi}`}
            aria-selected={idx === activeDot}
          />
        ))}
      </div>
    </div>
  );
}

export function VideoCarousel({ videos }) {
  const trackRef = useRef(null);

  const scrollByVideo = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.78, behavior: 'smooth' });
  };

  return (
    <div
      className="snap-carousel-shell"
      aria-roledescription="carousel"
      aria-label="पूजन वीडियो स्लाइडर"
    >
      <button
        type="button"
        className="snap-arrow desktop-only prev"
        onClick={() => scrollByVideo(-1)}
        aria-label="पिछले वीडियो"
      >
        ❮
      </button>

      <div className="snap-track video-snap-track" ref={trackRef}>
        {videos.map((vid) => (
          <div key={vid.id} className="video-card snap-video-card">
            <video controls preload="none" playsInline src={vid.src} />
            <div className="video-card-title">{vid.title}</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="snap-arrow desktop-only next"
        onClick={() => scrollByVideo(1)}
        aria-label="अगले वीडियो"
      >
        ❯
      </button>
    </div>
  );
}
