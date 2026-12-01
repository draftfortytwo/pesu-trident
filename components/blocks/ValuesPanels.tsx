'use client';

import { useEffect, useRef, useState } from 'react';

type Value = { word: string; text?: string };

/**
 * Values as tall panels showing only their initials (P · E · S). The open panel widens,
 * turns navy and writes out the rest of its word. Cycles gently until someone interacts.
 */
export default function ValuesPanels({ values }: { values: Value[] }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (timer) { clearInterval(timer); timer = null; }
      if (e.isIntersecting && !touched.current) {
        timer = setInterval(() => { if (!touched.current) setActive(a => (a + 1) % values.length); }, 3600);
      }
    }, { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [values.length]);

  const open = (i: number) => { touched.current = true; setActive(i); };

  return (
    <div className="vp" ref={root} role="tablist" aria-label="Values">
      {values.map((v, i) => {
        const on = active === i;
        const rest = v.word.slice(1);
        return (
          <button
            key={v.word} type="button" role="tab" aria-selected={on}
            className={`vp-panel${on ? ' is-on' : ''}`}
            onMouseEnter={() => open(i)} onFocus={() => open(i)} onClick={() => open(i)}
          >
            <span className="vp-initial" aria-hidden="true">{v.word.charAt(0)}</span>
            <span className="vp-body">
              <span className="vp-word" aria-label={v.word}>
                <span className="vp-first" aria-hidden="true">{v.word.charAt(0)}</span>
                {[...rest].map((ch, k) => (
                  <span key={k} className="vp-ch" aria-hidden="true" style={{ '--k': k } as React.CSSProperties}>{ch}</span>
                ))}
              </span>
              {v.text && <span className="vp-text">{v.text}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
