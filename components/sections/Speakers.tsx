'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { speakers } from '@/content/site';
import { Arrow } from '../Icons';
import { gsap, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';

export default function Speakers() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = root.current!;
    gsap.matchMedia().add(MOTION_OK, () => {
      revealIn(el);
      // portraits open upward, one after another
      gsap.from(el.querySelectorAll('.speaker-portrait'), {
        clipPath: 'inset(100% 0% 0% 0% round 10px)', duration: 1.2, ease: 'expo.inOut', stagger: .12, clearProps: 'clipPath',
        scrollTrigger: { trigger: el.querySelector('.speakers'), start: 'top 80%', once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="speakers-sec band" aria-labelledby="speakers-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>Key speakers</p>
            <h2 id="speakers-title" className="statement" data-reveal>Keynotes, <strong>announced soon.</strong></h2>
          </div>
          <p className="sec-intro" data-reveal>Speakers from academia, industry and government will be announced in the coming months.</p>
        </div>
        <div className="speakers" data-stagger>
          {speakers.map((s, i) => (
            <article className="speaker" key={i}>
              <div className="speaker-portrait">
                {s ? (
                  <img src={s.photo} alt={s.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <svg className="speaker-silhouette" viewBox="0 0 120 140" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <circle cx="60" cy="52" r="24" /><path d="M16 140c3-34 21-52 44-52s41 18 44 52" />
                  </svg>
                )}
              </div>
              <span className="speaker-num">Keynote {String(i + 1).padStart(2, '0')}</span>
              <h3>{s ? s.name : 'To be announced'}</h3>
              {s ? <p style={{ margin: '4px 10px 0', fontSize: 14, color: 'var(--ink-soft)' }}>{s.role}</p> : null}
            </article>
          ))}
        </div>
        <div className="speakers-foot" data-reveal>
          <Link className="btn btn--ghost" href="/key-speakers">Key speakers <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
