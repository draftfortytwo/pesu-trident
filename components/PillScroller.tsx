'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow } from './Icons';

/**
 * Wraps a sideways-scrolling row of pills (its single child is the scroller).
 * Fades whichever edge has more pills hidden and shows a small arrow there.
 */
export default function PillScroller({ children, className = '' }: { children: ReactNode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);

  const scroller = () => wrap.current?.firstElementChild as HTMLElement | null;

  useEffect(() => {
    const sc = scroller();
    if (!sc) return;
    const update = () => {
      setLeft(sc.scrollLeft > 4);
      setRight(sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 4);
    };
    update();
    sc.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(sc);
    return () => { sc.removeEventListener('scroll', update); ro.disconnect(); };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const sc = scroller();
    sc?.scrollBy({ left: dir * sc.clientWidth * 0.7, behavior: 'smooth' });
  };

  return (
    <div ref={wrap} className={`pill-scroller ${className}${left ? ' can-left' : ''}${right ? ' can-right' : ''}`}>
      {children}
      <button type="button" className="ps-arrow ps-arrow--left" tabIndex={-1} aria-hidden="true" onClick={() => nudge(-1)}><Arrow /></button>
      <button type="button" className="ps-arrow ps-arrow--right" tabIndex={-1} aria-hidden="true" onClick={() => nudge(1)}><Arrow /></button>
    </div>
  );
}
