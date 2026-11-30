'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '@/lib/gsap';

type Stage = { title: string; when: string; points: string[] };

const pad = (n: number) => String(n).padStart(2, '0');

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The four submission stages as a guided walkthrough.
 * Desktop: a pinned list of stages on the left with a line that fills as you read; the current stage lights up.
 * Phone: a sticky "Stage n of 4" bar; each stage's ticks draw themselves.
 */
export default function StageWalk({ stages, head }: { stages: Stage[]; head?: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const n = stages.length;

  useGSAP(() => {
    const el = root.current!;
    const blocks = gsap.utils.toArray<HTMLElement>('.walk-stage', el);
    const mm = gsap.matchMedia();

    // which stage is being read: shared by the desktop list and the phone bar
    blocks.forEach((b, i) => {
      ScrollTrigger.create({
        trigger: b, start: 'top 55%', end: 'bottom 55%',
        onToggle: self => { if (self.isActive) setActive(i); },
      });
    });
    ScrollTrigger.create({
      trigger: el.querySelector('.walk-stages'), start: 'top 55%', end: 'bottom 55%',
      onLeaveBack: () => setActive(-1),
    });

    mm.add(MOTION_OK, () => {
      el.classList.add('is-anim');

      // progress: the vertical line on desktop, the bar on phones
      const range = { trigger: el.querySelector('.walk-stages'), start: 'top 55%', end: 'bottom 55%', scrub: 0.4 };
      gsap.fromTo(el.querySelector('.walk-line i'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { ...range } });
      gsap.fromTo(el.querySelector('.walk-bar-fill i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...range } });

      // each stage's steps slide in and their ticks draw as it arrives
      blocks.forEach(b => {
        const items = b.querySelectorAll('.walk-points li');
        const ticks = b.querySelectorAll('.walk-points path');
        gsap.timeline({ scrollTrigger: { trigger: b, start: 'top 78%', toggleActions: 'play none none reverse' } })
          .from(b.querySelector('.walk-head'), { y: 18, autoAlpha: 0, duration: 0.6, ease: 'power2.out' })
          .from(items, { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.1)
          .fromTo(ticks, { strokeDashoffset: 16 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.09, ease: 'power1.out' }, 0.3);
      });

      return () => el.classList.remove('is-anim');
    });
  }, { scope: root });

  // the line runs from the centre of the first dot to the centre of the last, and no further
  useEffect(() => {
    const nav = root.current?.querySelector<HTMLElement>('.walk-nav');
    const line = nav?.querySelector<HTMLElement>('.walk-line');
    if (!nav || !line) return;
    const place = () => {
      const links = [...nav.querySelectorAll<HTMLElement>('a')];
      if (!links.length) return;
      const centre = (a: HTMLElement) => {
        const dot = getComputedStyle(a, '::before');
        return a.getBoundingClientRect().top - nav.getBoundingClientRect().top + parseFloat(dot.top) + parseFloat(dot.height) / 2;
      };
      const top = centre(links[0]);
      line.style.top = `${top}px`;
      line.style.bottom = 'auto';
      line.style.height = `${centre(links[links.length - 1]) - top}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    return () => ro.disconnect();
  }, []);

  const current = Math.max(active, 0);

  return (
    <div className="walk" ref={root}>
      {/* desktop: the section heading and the list of stages stay pinned together */}
      <div className="walk-side">
      {head && <div className="walk-title">{head}</div>}
      <nav className="walk-nav" aria-label="Submission stages">
        <span className="walk-line" aria-hidden="true"><i /></span>
        <ol>
          {stages.map((s, i) => (
            <li key={s.title}>
              <a href={`#stage-${i + 1}`} aria-current={active === i ? 'step' : undefined}>
                <span className="walk-nav-num">{pad(i + 1)}</span>
                <span className="walk-nav-title">{s.title}</span>
                <span className="walk-nav-when">{s.when}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      </div>

      {/* phone: sticky progress bar */}
      <div className="walk-bar" aria-hidden="true">
        <span className="walk-bar-label">Stage <b>{current + 1}</b> of {n}<em>{stages[current].title}</em></span>
        <span className="walk-bar-fill"><i /></span>
      </div>


      <ol className="walk-stages">
        {stages.map((s, i) => (
          <li key={s.title} id={`stage-${i + 1}`} className={`walk-stage${active === i ? ' is-current' : ''}`}>
            <div className="walk-head">
              <span className="walk-num" aria-hidden="true">{pad(i + 1)}</span>
              <h3>{s.title}</h3>
              <p className="walk-when">{s.when}</p>
            </div>
            <ul className="format-list walk-points">
              {s.points.map(pt => <li key={pt}><Check />{pt}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
