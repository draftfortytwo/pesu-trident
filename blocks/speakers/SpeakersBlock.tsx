'use client';

import { useRef } from 'react';
import type block from './schema';
import { need, SmartLink, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import { Arrow } from '@/components/Icons';
import { gsap, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';

export default function SpeakersBlock({ id, props, globals }: BlockProps<typeof block>) {
  const speakers = need(globals, 'speakers');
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
    <section ref={root} className="speakers-sec band" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <div className="speakers" data-stagger>
          {speakers.map((s, i) => (
            <article className="speaker" key={i}>
              <div className="speaker-portrait">
                {s.name && s.photo ? (
                  <img src={s.photo.src} alt={s.photo.alt || s.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <svg className="speaker-silhouette" viewBox="0 0 120 140" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <circle cx="60" cy="52" r="24" /><path d="M16 140c3-34 21-52 44-52s41 18 44 52" />
                  </svg>
                )}
              </div>
              <span className="speaker-num">Keynote {String(i + 1).padStart(2, '0')}</span>
              <h3>{s.name ?? 'To be announced'}</h3>
              {s.name && s.role ? <p style={{ margin: '4px 10px 0', fontSize: 14, color: 'var(--ink-soft)' }}>{s.role}</p> : null}
            </article>
          ))}
        </div>
        <div className="speakers-foot" data-reveal>
          <SmartLink className="btn btn--ghost" href={props.button.href}>{props.button.label} <Arrow /></SmartLink>
        </div>
      </div>
    </section>
  );
}
