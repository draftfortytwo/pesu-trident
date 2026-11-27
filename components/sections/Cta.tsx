'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { conference } from '@/content/site';
import { Arrow } from '../Icons';
import { gsap, ScrollTrigger, useGSAP, daysUntil, MOTION_OK } from '@/lib/gsap';
import { makeLattice } from '@/lib/lattice';

export default function Cta() {
  const root = useRef<HTMLElement>(null);
  const [days, setDays] = useState<number | null>(null);

  // live countdown to the paper deadline, worked out on the visitor's device
  useEffect(() => { setDays(daysUntil(conference.paperDeadline)); }, []);

  useGSAP(() => {
    const el = root.current!;
    const panel = el.querySelector<HTMLElement>('.cta-panel')!;
    const lattice = makeLattice(el.querySelector('.cta-lattice') as HTMLElement,
      { T: 150, S: .42, color: '#D96E00', base: .16, peak: .5, offsetY: 30 });
    lattice.build();
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(panel, { y: 24, autoAlpha: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: panel, start: 'top 88%', once: true } });
      ScrollTrigger.create({ trigger: panel, start: 'top bottom', end: 'bottom top',
        onToggle: self => (self.isActive ? lattice.start() : lattice.stop()) });
    });
    return () => lattice.destroy();
  }, { scope: root });

  return (
    <section ref={root} className="cta band" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta-panel">
          <div className="cta-lattice" aria-hidden="true"><svg /></div>
          <p className="eyebrow eyebrow--light">Call for papers</p>
          <h2 id="cta-title" className="cta-title">Submit your paper by <strong>{conference.paperDeadlineLabel}</strong></h2>
          <p className="cta-sub">Original, unpublished research in any of the four tracks. Submissions open on <span className="nb">{conference.submissionsOpenLabel}</span>.</p>
          {days !== null && days >= 0 ? (
            <p className="cta-count">
              {days === 0 ? (<><b>Today</b> is the last day to submit</>) : (<><b>{days} {days === 1 ? 'day' : 'days'}</b> to go</>)}
            </p>
          ) : null}
          <div className="cta-actions">
            <Link className="btn btn--solid" href="/submission">Prepare your submission <Arrow /></Link>
            <Link className="btn btn--ghost" href="/call-for-papers">Read the call for papers</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
