'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { tracks } from '@/content/site';
import { Arrow, TrackIcon } from '../Icons';
import { gsap, ScrollTrigger, useGSAP, revealIn, MOTION_OK } from '@/lib/gsap';

export function TrackCard({ t }: { t: (typeof tracks)[number] }) {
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

export default function Tracks() {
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
    <section ref={root} className="tracks-sec band" aria-labelledby="tracks-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>Research tracks</p>
            <h2 id="tracks-title" className="statement" data-reveal>Four tracks where the <strong>research meets.</strong></h2>
          </div>
          <p className="sec-intro" data-reveal>Submissions are invited in four tracks. The topics are indicative: work aligned with a track&apos;s broader theme is welcome.</p>
        </div>
        <div className="tracks" data-stagger>
          {tracks.map(t => <TrackCard key={t.id} t={t} />)}
        </div>
        <div className="tracks-foot" data-reveal>
          <Link className="btn btn--ghost" href="/call-for-papers">Read the full call for papers <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
