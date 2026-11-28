'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

type Item = { title: string; text: string };

const PEEK = 16;      // px each card behind shows above the one in front
const MAX_DEPTH = 3;  // cards deeper than this fade out of the pile

/**
 * Review points as a deck: the block pins in the middle of the screen and each
 * card slides up onto the pile as you scroll. Without motion (or before JS)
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

      gsap.set(cards.slice(1), { yPercent: 130 });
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
        tl.to(cards[s], { yPercent: 0, ease: 'power3.out' }, at);
        for (let j = 0; j < s; j++) {
          const d = s - j;
          tl.to(cards[j], {
            y: -Math.min(d, MAX_DEPTH) * PEEK,   // deeper cards stay put and fade, so nothing rises into the clip edge
            scale: 1 - Math.min(d, MAX_DEPTH) * 0.05,
            '--shade': Math.min(d * 0.07, 0.21),
            autoAlpha: d > MAX_DEPTH ? 0 : 1,
          }, at);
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
          <li key={r.title} className="review-card">
            <span className="review-num" aria-hidden="true">{i + 1}</span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
