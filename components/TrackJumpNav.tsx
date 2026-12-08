'use client';

import { useEffect, useRef, useState } from 'react';
import PillScroller from './PillScroller';
import type { Track } from '@/content/site';
import { ScrollTrigger } from '@/lib/gsap';

/** Pinned pills that jump to each track and highlight the one being read. */
export default function TrackJumpNav({ tracks }: { tracks: Track[] }) {
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const triggers = tracks.map(t => ScrollTrigger.create({
      trigger: `#track-${t.id}`,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: self => { if (self.isActive) setActive(t.id); },
    }));
    // clear the highlight above the first track and below the last
    const outer = ScrollTrigger.create({
      trigger: '#tracks-list', start: 'top 45%', end: 'bottom 45%',
      onLeaveBack: () => setActive(null), onLeave: () => setActive(null),
    });
    return () => { triggers.forEach(t => t.kill()); outer.kill(); };
  }, [tracks]);

  // keep the active pill in view on narrow screens, where the row scrolls sideways
  useEffect(() => {
    if (!active || !bar.current) return;
    const nav = bar.current;
    if (nav.scrollWidth <= nav.clientWidth) return;
    const pill = nav.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!pill) return;
    // scroll the pill row sideways only; scrollIntoView would also nudge the page and fight the reader's scroll
    nav.scrollTo({ left: pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  // land the track's heading just below whatever is pinned at the top once the scroll finishes:
  // scrolling down hides the header (only the pill bar stays); scrolling up brings the header back
  const jump = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(`track-${id}`);
    const strip = bar.current?.closest<HTMLElement>('.track-jump-bar');
    if (!el || !strip) return;
    e.preventDefault();
    const header = document.querySelector<HTMLElement>('.site-header');
    const headerH = header?.offsetHeight ?? 0;
    const padTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
    const contentTop = el.getBoundingClientRect().top + window.scrollY + padTop;
    const goingDown = contentTop > window.scrollY + window.innerHeight * 0.3;
    const pinned = strip.offsetHeight + (goingDown && window.scrollY + 1 > 420 ? 0 : headerH);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, contentTop - pinned - 28), behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#track-${id}`);
  };

  return (
    <div className="track-jump-bar">
      <PillScroller>
      <nav ref={bar} className="track-jump wrap" aria-label="Jump to a track">
        {tracks.map(t => (
          <a key={t.id} data-id={t.id} href={`#track-${t.id}`} aria-current={active === t.id ? 'true' : undefined} onClick={e => jump(e, t.id)}>
            <span>Track {t.id}</span>{t.name}
          </a>
        ))}
      </nav>
      </PillScroller>
    </div>
  );
}
