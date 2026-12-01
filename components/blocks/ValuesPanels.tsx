'use client';

import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from '@/lib/gsap';

type Value = { word: string; text?: string };

/**
 * Values as their initials, set large and bold (P E S), each with its word below.
 * As the section scrolls through, each initial deepens in turn from a faint tint to full navy
 * and its word to full orange. With reduced motion they simply show in full colour.
 */
export default function ValuesPanels({ values }: { values: Value[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current!;
    const items = gsap.utils.toArray<HTMLElement>('.vt-item', el);
    const n = items.length;
    const paint = (p: number) => {
      // items warm one after another; each takes its own slice of the scroll with a little overlap
      items.forEach((it, i) => {
        const t = gsap.utils.clamp(0, 1, p * (n + 0.25) - i);  // the last one completes just before the end of the range
        it.style.setProperty('--t', t.toFixed(3));
      });
    };
    gsap.matchMedia()
      .add(MOTION_OK, () => {
        paint(0);
        const st = ScrollTrigger.create({
          trigger: el, start: 'top 92%', end: 'top 42%', scrub: 0.3,
          onUpdate: self => paint(self.progress),
        });
        return () => st.kill();
      })
      .add('(prefers-reduced-motion: reduce)', () => paint(1));
  }, { scope: root });

  return (
    <div className="vt" ref={root}>
      {values.map(v => (
        <div key={v.word} className="vt-item" style={{ '--t': 1 } as React.CSSProperties}>
          <span className="vt-letter" data-round={/[CGOQS]/i.test(v.word.charAt(0)) || undefined} aria-hidden="true">{v.word.charAt(0)}</span>
          <span className="vt-word">{v.word}</span>
          {v.text && <span className="vt-text">{v.text}</span>}
        </div>
      ))}
    </div>
  );
}
