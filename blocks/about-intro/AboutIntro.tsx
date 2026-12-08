'use client';

import { useRef } from 'react';
import type block from './schema';
import { SmartLink, NoBreakHyphens, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import { Arrow } from '@/components/Icons';
import { gsap, ScrollTrigger, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';
import { makeLattice } from '@/lib/lattice';

export default function AboutIntro({ id, props }: BlockProps<typeof block>) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = root.current!;
    const lattice = makeLattice(el.querySelector('.about-lattice') as HTMLElement);
    lattice.build();
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      revealIn(el);
      // the lattice comes alive only while the section is on screen
      ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top',
        onToggle: self => (self.isActive ? lattice.start() : lattice.stop()) });
    });
    return () => lattice.destroy();
  }, { scope: root });

  return (
    <section ref={root} className="about band" id={id} aria-labelledby={`${id}-title`}>
      <div className="about-lattice" aria-hidden="true"><svg /></div>
      <div className="wrap">
        <div className="about-grid">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <div className="about-text">
            {props.paragraphs.map((p, i) => <p key={i} data-reveal><NoBreakHyphens text={p} /></p>)}
            <SmartLink className="btn btn--solid about-btn" href={props.button.href} data-reveal>{props.button.label} <Arrow /></SmartLink>
          </div>
        </div>
        <dl className="facts" data-stagger>
          {props.facts.map(f => (<div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}
