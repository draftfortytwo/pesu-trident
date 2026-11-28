'use client';

import { useRef } from 'react';
import { gsap, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';

/** Wraps inner-page content so its [data-reveal] / [data-stagger] parts animate in on scroll. */
export default function PageReveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      revealIn(root.current!);
      // [data-parallax]: drifts gently against the scroll
      root.current!.querySelectorAll<HTMLElement>('[data-parallax]').forEach(el => {
        gsap.fromTo(el, { yPercent: 18 }, {
          yPercent: -18, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
  }, { scope: root });
  return <div ref={root}>{children}</div>;
}
