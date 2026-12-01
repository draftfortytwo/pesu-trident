'use client';

import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';
import { logo } from '@/content/site';

/** A very faint PES compass that turns gently as its section scrolls past. */
export default function ScrollCompass() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = root.current!;
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(el.querySelector('img'), { rotation: -60 }, {
        rotation: 120, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });
  }, { scope: root });
  return (
    <div ref={root} className="blk-compass" aria-hidden="true">
      <img src={logo.emblem} alt="" width={198} height={198} />
    </div>
  );
}
