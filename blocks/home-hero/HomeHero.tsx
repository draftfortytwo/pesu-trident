'use client';

import { useRef, useState } from 'react';
import { hosts, logo } from '@/content/site';
import type block from './schema';
import { need, SmartLink, type BlockProps } from '../_shared/ui';
import { Arrow } from '@/components/Icons';
import { gsap, useGSAP, MOTION_OK, MOTION_REDUCED, daysUntil } from '@/lib/gsap';

export default function HomeHero({ id, props, globals }: BlockProps<typeof block>) {
  const conference = need(globals, 'conference');
  const heroDates = need(globals, 'key-dates').filter(m => m.hero);
  const root = useRef<HTMLElement>(null);
  // index of the next date still to come (worked out on the visitor's device); -1 once all have passed
  const [next, setNext] = useState<number | null>(null);

  useGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const nextIdx = heroDates.findIndex(m => daysUntil(m.date) >= 0);
    setNext(nextIdx);
    // how far along the line the orange progress runs: up to the next dot
    const progress = nextIdx === -1 ? 1 : nextIdx / (heroDates.length - 1);
    const hd = el.querySelector('.hero-dates')!;
    const hdTrack = hd.querySelector('.hd-track')!, hdFill = hd.querySelector('.hd-fill')!;
    const narrow = window.matchMedia('(max-width:760px)').matches;   // phones: a plain list, so whole rows fade in
    const hdDots = hd.querySelectorAll('.hd-dot'), hdHead = hd.querySelector('.hd-head')!;
    const hdText = hd.querySelectorAll(narrow ? '.hd-item' : '.hd-text, .hd-pill');
    const caps = Array.from(el.querySelectorAll('.cap'));

    mm.add(MOTION_REDUCED, () => {
      caps.forEach(c => c.classList.add('lit'));
      gsap.set(el.querySelectorAll('.hero-in, .hero-title, .building, .hero-dates'), { autoAlpha: 1 });
      gsap.set(hdFill, { scaleX: progress });
    });

    mm.add(MOTION_OK, () => {
      const title = el.querySelector('.hero-title')!;
      const heroIn = Array.from(el.querySelectorAll('.hero-in'));   // full name, credits, meta, actions
      const building = el.querySelector('.building')!;
      gsap.set(heroIn, { autoAlpha: 0, y: 16 });
      gsap.set(building, { autoAlpha: 0, y: 40 });

      const timers: ReturnType<typeof setTimeout>[] = [];
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(building, { autoAlpha: 1, y: 0, duration: 1.4 }, .3)                                  // building rises into place
        .fromTo(title, { autoAlpha: 1, clipPath: 'inset(0% 100% 0% 0%)', y: 10 },                 // logo wipes in from the left
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.3, ease: 'expo.out', clearProps: 'clipPath' }, .35)
        .from(title.querySelector('img'), { scale: 1.04, duration: 1.6, ease: 'power2.out', transformOrigin: '0% 50%' }, .35)
        .to(heroIn[0], { autoAlpha: 1, y: 0, duration: .8 }, 1.05)                                // full name
        .add(() => caps.forEach((c, i) => timers.push(setTimeout(() => c.classList.add('lit'), i * 130))), 1.35)
        .to(heroIn.slice(1), { autoAlpha: 1, y: 0, duration: .8, stagger: .12 }, 1.3)
        // the date line: heading, then the line draws across, the dots land, the dates follow
        .set(hd, { autoAlpha: 1 }, 1.2)
        .fromTo(hdHead, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .7 }, 1.2)
        .fromTo(hdTrack, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 1.35)
        .fromTo(hdDots, { scale: 0 }, { scale: 1, duration: .5, ease: 'back.out(2.2)', stagger: .22 }, 1.45)
        .fromTo(hdText, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .11 }, 1.55)
        .fromTo(hdFill, { scaleX: 0 }, { scaleX: progress, duration: 1, ease: 'power2.inOut' }, 2.2);

      // the illustration drifts slightly slower than the page
      gsap.to(el.querySelector('.hero-side'), { yPercent: -5, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });

      return () => { timers.forEach(clearTimeout); };
    });
  }, { scope: root });

  // "Trustworthy, Resilient, …": first letter of each capitalised word lights up
  const words = conference.acronymWords;

  return (
    <section ref={root} className="hero" id={id} aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-title">
            <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} fetchPriority="high" />
          </h1>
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
            <SmartLink className="btn btn--solid" href={props.primary.href}>{props.primary.label} <Arrow /></SmartLink>
            <SmartLink className="btn btn--ghost" href={props.secondary.href}>{props.secondary.label}</SmartLink>
          </div>
        </div>
        <div className="hero-side">
        <figure className="hero-visual">
          <div className="building">
            <img src="/img/pes-building.webp" alt="Illustration of the PES University building" width={1243} height={560} decoding="async" fetchPriority="high" />
          </div>
        </figure>
          <div className="hero-dates">
            <div className="hd-head">
              <span className="hd-title">{props.datesTitle}</span>
            </div>
            <ol className="hd-line">
              <span className="hd-track" aria-hidden="true"><span className="hd-fill" /></span>
              {heroDates.map((m, i) => {
                const state = next === null ? '' : next === -1 || i < next ? ' is-past' : i === next ? ' is-next' : '';
                return (
                  <li key={m.date} className={`hd-item${state}`}>
                    <span className="hd-mark"><span className="hd-dot" />{i === next && <span className="hd-pill">Next</span>}</span>
                    <span className="hd-text">
                      <time dateTime={m.date}>{m.short}</time>
                      <span>{m.hero}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true" />
    </section>
  );
}
