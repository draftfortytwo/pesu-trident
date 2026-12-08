'use client';

import { useEffect, useRef, useState } from 'react';
import type block from './schema';
import { need, SmartLink, type BlockProps } from '../_shared/ui';
import { Arrow } from '@/components/Icons';
import { gsap, ScrollTrigger, useGSAP, daysUntil, MOTION_OK } from '@/lib/gsap';
import { makeLattice } from '@/lib/lattice';

const DEFAULTS = {
  eyebrow: 'Call for papers',
  title: 'Submit your paper by',
  text: 'Original, unpublished research in any of the four tracks.',
  primary: { label: 'Prepare your submission', href: '/submission' },
  secondary: { label: 'Read the call for papers', href: '/call-for-papers' },
};

export default function CtaBlock({ props, globals }: BlockProps<typeof block>) {
  const conference = need(globals, 'conference');
  const copy = { ...DEFAULTS, ...props };
  const root = useRef<HTMLElement>(null);
  const [days, setDays] = useState<number | null>(null);

  // live countdown to the paper deadline, worked out on the visitor's device
  useEffect(() => { setDays(daysUntil(conference.paperDeadline)); }, [conference.paperDeadline]);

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
          <p className="eyebrow eyebrow--light">{copy.eyebrow}</p>
          <h2 id="cta-title" className="cta-title">{copy.title} <strong>{conference.paperDeadlineLabel}</strong></h2>
          <p className="cta-sub">{copy.text} Submissions open on <span className="nb">{conference.submissionsOpenLabel}</span>.</p>
          {days !== null && days >= 0 ? (
            <p className="cta-count">
              {days === 0 ? (<><b>Today</b> is the last day to submit</>) : (<><b>{days} {days === 1 ? 'day' : 'days'}</b> to go</>)}
            </p>
          ) : null}
          <div className="cta-actions">
            <SmartLink className="btn btn--solid" href={copy.primary.href}>{copy.primary.label} <Arrow /></SmartLink>
            <SmartLink className="btn btn--ghost" href={copy.secondary.href}>{copy.secondary.label}</SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
