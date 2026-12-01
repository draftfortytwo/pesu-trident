'use client';

import { useEffect, useRef, useState } from 'react';

type Value = { word: string; text?: string };

/**
 * Values as their initials, set large and bold (P E S), each with its word below.
 * Every 5 seconds the highlight moves on: that initial turns orange and its word
 * writes itself in while the previous one fades back. Hover or tap to bring one forward.
 */
export default function ValuesPanels({ values }: { values: Value[] }) {
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (timer) { clearInterval(timer); timer = null; }
      if (e.isIntersecting) timer = setInterval(() => { if (!paused.current) setActive(a => (a + 1) % values.length); }, 5000);
    }, { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [values.length]);

  return (
    <div className="vt" ref={root} role="tablist" aria-label="Values"
      onMouseLeave={() => { paused.current = false; }}>
      {values.map((v, i) => {
        const on = active === i;
        return (
          <button
            key={v.word} type="button" role="tab" aria-selected={on}
            className={`vt-item${on ? ' is-on' : ''}`}
            onMouseEnter={() => { paused.current = true; setActive(i); }}
            onFocus={() => setActive(i)} onClick={() => setActive(i)}
          >
            <span className="vt-letter" data-round={/[CGOQS]/i.test(v.word.charAt(0)) || undefined} aria-hidden="true">{v.word.charAt(0)}</span>
            <span className="vt-word" aria-label={v.word}>
              {[...v.word].map((ch, k) => (
                <span key={k} className="vt-ch" aria-hidden="true" style={{ '--k': k } as React.CSSProperties}>{ch}</span>
              ))}
            </span>
            {v.text && <span className="vt-text">{v.text}</span>}
          </button>
        );
      })}
    </div>
  );
}
