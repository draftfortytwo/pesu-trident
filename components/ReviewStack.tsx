'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

type Item = { title: string; text: string };

// a small, fixed tilt per card so the pile looks hand-placed (degrees)
const TILT = [-1.1, 0.8, -0.5, 1.2, -0.9, 0.6];


/**
 * Review points as a deck: the block pins in the middle of the screen and each
 * card slides up onto the pile as you scroll, leaving the titles of the earlier
 * cards visible above it. Without motion (or before JS)
 * the cards render as a plain grid.
 */
export default function ReviewStack({ items, head }: { items: Item[]; head: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const n = items.length;

  useGSAP(() => {
    const el = root.current!;
    gsap.matchMedia().add(MOTION_OK, () => {
      const cards = gsap.utils.toArray<HTMLElement>('.review-card', el);
      const bar = el.querySelector('.review-bar i');
      el.classList.add('is-stacked');

      const grid = el.querySelector<HTMLElement>('.review-grid')!;
      gsap.set(cards, { rotation: (i: number) => TILT[i % TILT.length], transformOrigin: '50% 50%' });
      gsap.set(bar, { scaleX: 1 / n });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'center center',
          end: () => `+=${(n - 1) * window.innerHeight * 0.55}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => setStep(Math.min(n - 1, Math.round(self.progress * (n - 1 + 0.4) - 0.2))),
        },
      });

      for (let s = 1; s < n; s++) {
        const at = s - 1;
        // each card slides up into the slot just below the previous card's heading row
        // waiting cards sit just below the deck's clipped edge, so they're hidden until their turn
        const tilt = TILT[s % TILT.length];
        tl.fromTo(cards[s],
          { y: () => grid.clientHeight - cards[s].offsetTop + 24, rotation: tilt * 3 },
          { y: 0, rotation: tilt, ease: 'power3.out' }, at);
        for (let j = 0; j < s; j++) {
          tl.to(cards[j], { '--shade': Math.min((s - j) * 0.025, 0.06) }, at);
        }
        tl.to(bar, { scaleX: (s + 1) / n }, at);
      }
      tl.to({}, { duration: 0.4 }); // short hold on the full pile before releasing

      return () => {
        el.classList.remove('is-stacked');
        setStep(0);
      };
    });
  }, { scope: root });

  return (
    <div className="review-layout" ref={root}>
      <div className="review-side">
        {head}
        <div className="review-progress" aria-hidden="true">
          <span className="review-count"><b>{String(step + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
          <span className="review-bar"><i /></span>
        </div>
      </div>
      <ol className="review-grid">
        {items.map((r, i) => (
          <li key={r.title} className="review-card" style={{ '--i': i } as React.CSSProperties}>
            <div className="review-head">
              <span className="review-num" aria-hidden="true">{i + 1}</span>
              <h3>{r.title}</h3>
            </div>
            <p>{r.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
