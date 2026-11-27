'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { conference, hosts } from '@/content/site';
import { Arrow } from '../Icons';
import { gsap, SplitText, useGSAP, MOTION_OK, MOTION_REDUCED } from '@/lib/gsap';

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const caps = Array.from(el.querySelectorAll('.cap'));

    mm.add(MOTION_REDUCED, () => {
      caps.forEach(c => c.classList.add('lit'));
      gsap.set(el.querySelectorAll('.hero-in, .hero-title, .building'), { autoAlpha: 1 });
    });

    mm.add(MOTION_OK, () => {
      const title = el.querySelector('.hero-title')!;
      const heroIn = Array.from(el.querySelectorAll('.hero-in'));   // PESU, 2027, full name, credits, meta, actions
      const building = el.querySelector('.building')!;
      gsap.set(heroIn, { autoAlpha: 0, y: 16 });
      gsap.set(building, { autoAlpha: 0, y: 40 });
      gsap.set(title, { autoAlpha: 0 });

      let split: SplitText | null = null;
      const timers: ReturnType<typeof setTimeout>[] = [];
      const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);
      fontsReady.then(() => {
        split = SplitText.create(title, { type: 'chars', mask: 'chars' });
        gsap.set(title, { autoAlpha: 1 });
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .to(building, { autoAlpha: 1, y: 0, duration: 1.4 }, .3)                 // building rises into place
          .to(heroIn[0], { autoAlpha: 1, y: 0, duration: .8 }, .25)                // PESU
          .from(split.chars, { yPercent: 110, duration: 1.1, stagger: .06, ease: 'expo.out' }, .35)
          .to(heroIn[1], { autoAlpha: 1, y: 0, duration: .8 }, 1.0)                // 2027
          .to(heroIn[2], { autoAlpha: 1, y: 0, duration: .8 }, 1.25)               // full name
          .add(() => caps.forEach((c, i) => timers.push(setTimeout(() => c.classList.add('lit'), i * 130))), 1.55)
          .to(heroIn.slice(3), { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, 1.5);
      });

      // the illustration drifts slightly slower than the page
      gsap.to(el.querySelector('.hero-visual'), { yPercent: -5, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });

      return () => { timers.forEach(clearTimeout); split?.revert(); };
    });
  }, { scope: root });

  // "Trustworthy, Resilient, …": first letter of each capitalised word lights up
  const words = conference.acronymWords;

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="hero-title"><span className="pesu hero-in">PESU</span><span className="hero-title">TRIDENT</span></h1>
          <span className="year hero-in">{conference.year}</span>
          <p className="fullname acronym hero-in">
            {words.map((w, i) => (
              <span key={i}>
                {w === 'and' ? 'and' : (<><span className="cap">{w[0]}</span>{w.slice(1)}</>)}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
          <div className="credits hero-in">
            <div className="credit">
              <span className="credit-label">Hosted by</span>
              <img src={hosts.hostedBy.logo} alt={hosts.hostedBy.name} width={hosts.hostedBy.w} height={hosts.hostedBy.h} className="logo-pes" />
            </div>
            <span className="credit-divider" aria-hidden="true" />
            <div className="credit">
              <span className="credit-label">Co-sponsored by</span>
              <span className="credit-logos">
                {hosts.coSponsors.map(s => (
                  <img key={s.name} src={s.logo} alt={s.name} width={s.w} height={s.h} className={s.className} />
                ))}
              </span>
            </div>
          </div>
          <div className="meta hero-in">
            <span className="date">{conference.dates}</span>
            <span className="venue">{conference.venue}</span>
          </div>
          <div className="actions hero-in">
            <Link className="btn btn--solid" href="/call-for-papers">Call for papers <Arrow /></Link>
            <Link className="btn btn--ghost" href="/submission">How to submit</Link>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="building">
            <img src="/img/pes-building.webp" alt="Illustration of the PES University building" width={1243} height={560} decoding="async" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="scroll-cue" aria-hidden="true" />
    </section>
  );
}
