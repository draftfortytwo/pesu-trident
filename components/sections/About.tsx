'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { about } from '@/content/site';
import { Arrow } from '../Icons';
import { gsap, ScrollTrigger, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';
import { makeLattice } from '@/lib/lattice';

export default function About() {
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
    <section ref={root} className="about band" aria-labelledby="about-title">
      <div className="about-lattice" aria-hidden="true"><svg /></div>
      <div className="wrap">
        <div className="about-grid">
          <div>
            <p className="eyebrow" data-reveal>About the conference</p>
            <h2 id="about-title" className="statement" data-reveal>{about.statement[0]}<strong>{about.statement[1]}</strong></h2>
          </div>
          <div className="about-text">
            <p data-reveal>TRIDENT brings together researchers and practitioners working where cybersecurity, <span className="nb">cyber-physical</span> systems, artificial intelligence and <span className="nb">IT–IoT–OT</span> convergence meet.</p>
            <p data-reveal>Hosted by PES University&apos;s Center for Information Security, Forensics and Cyber Resilience (C-ISFCR) and its Center for Internet of Things (C-IoT), the conference also covers digital forensics, resilient digital infrastructure and the sustainability of these technologies.</p>
            <Link className="btn btn--solid about-btn" href="/call-for-papers" data-reveal>Read the call for papers <Arrow /></Link>
          </div>
        </div>
        <dl className="facts" data-stagger>
          {about.facts.map(f => (<div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}
