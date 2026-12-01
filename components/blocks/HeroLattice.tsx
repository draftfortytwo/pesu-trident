'use client';

import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from '@/lib/gsap';
import { makeLattice } from '@/lib/lattice';

/** The animated PES-star lattice, laid behind a page hero. */
export default function HeroLattice() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const lattice = makeLattice(el, { T: 150, offsetY: 20 });
    lattice.build();
    const onResize = () => lattice.build();
    window.addEventListener('resize', onResize);
    gsap.matchMedia().add(MOTION_OK, () => {
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top',
        onToggle: self => (self.isActive ? lattice.start() : lattice.stop()) });
    });
    return () => { window.removeEventListener('resize', onResize); lattice.destroy(); };
  }, { scope: root });
  return <div ref={root} className="about-lattice hero-lattice" aria-hidden="true"><svg /></div>;
}
