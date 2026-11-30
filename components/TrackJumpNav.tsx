'use client';

import { useEffect, useRef, useState } from 'react';
import PillScroller from './PillScroller';
import { tracks } from '@/content/site';
import { ScrollTrigger } from '@/lib/gsap';

/** Pinned pills that jump to each track and highlight the one being read. */
export default function TrackJumpNav() {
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
  }, []);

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

  return (
    <div className="track-jump-bar">
      <PillScroller>
      <nav ref={bar} className="track-jump wrap" aria-label="Jump to a track">
        {tracks.map(t => (
          <a key={t.id} data-id={t.id} href={`#track-${t.id}`} aria-current={active === t.id ? 'true' : undefined}>
            <span>Track {t.id}</span>{t.name}
          </a>
        ))}
      </nav>
      </PillScroller>
    </div>
  );
}
