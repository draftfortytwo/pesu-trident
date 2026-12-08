'use client';

import Link from 'next/link';
import { useRef } from 'react';
import type { Track } from '@/content/site';
import type block from './schema';
import { need, SmartLink, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import { Arrow, TrackIcon } from '@/components/Icons';
import { gsap, ScrollTrigger, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';

export function TrackCard({ t }: { t: Track }) {
  return (
    <Link className="track" href={`/tracks/${t.id}`}>
      <div className="track-face">
        <TrackIcon kind={t.icon} />
        <span className="track-num">Track {t.id}</span>
        <h3>{t.name}</h3>
        <dl className="track-chairs">
          <div><dt>Chair</dt><dd>{t.chair}</dd></div>
          <div><dt>Co-Chair</dt><dd>{t.coChair}</dd></div>
        </dl>
        <span className="track-hint">
          <span className="hint-text">View topics</span>
          <span className="hint-arrow" aria-hidden="true"><Arrow /></span>
        </span>
      </div>
    </Link>
  );
}

export default function TrackCards({ id, props, globals }: BlockProps<typeof block>) {
  const tracks = need(globals, 'tracks') as Track[];
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => revealIn(root.current!));
    // phones and touch screens have no hover: the card crossing the middle of the screen takes on the hover look
    mm.add('(hover: none), (max-width: 760px)', () => {
      root.current!.querySelectorAll<HTMLElement>('.track').forEach(card => {
        ScrollTrigger.create({ trigger: card, start: 'top 55%', end: 'bottom 55%', toggleClass: { targets: card, className: 'is-active' } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="tracks-sec band" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <div className="tracks" data-stagger>
          {tracks.map(t => <TrackCard key={t.id} t={t} />)}
        </div>
        <div className="tracks-foot" data-reveal>
          <SmartLink className="btn btn--ghost" href={props.button.href}>{props.button.label} <Arrow /></SmartLink>
        </div>
      </div>
    </section>
  );
}
