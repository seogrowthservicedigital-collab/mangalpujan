'use client';

import { useEffect, useRef, useState } from 'react';
import { ABOUT_CONTENT } from '@/lib/data';

export default function Counter() {
  const rowRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState(
    ABOUT_CONTENT.counters.map(() => 0)
  );

  useEffect(() => {
    const node = rowRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setValues(
        ABOUT_CONTENT.counters.map((c) => Math.floor(c.value * progress))
      );
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setValues(ABOUT_CONTENT.counters.map((c) => c.value));
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started]);

  return (
    <div className="counters-ribbon" ref={rowRef}>
      {ABOUT_CONTENT.counters.map((item, idx) => (
        <div key={item.id} className="counter-ribbon-cell">
          {idx > 0 && (
            <span className="counter-diamond-sep" aria-hidden="true">
              ◆
            </span>
          )}
          <div className="counter-item">
            <div className="counter-value">
              {values[idx]}
              {item.suffix}
            </div>
            <div className="counter-label">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
