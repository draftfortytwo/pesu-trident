'use client';

import { useEffect, useRef, useState } from 'react';
import type { Milestone } from '@/content/site';
import type block from './schema';
import { need, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import { gsap, ScrollTrigger, useGSAP, daysUntil, MOTION_OK, MOTION_REDUCED } from '@/lib/gsap';

type Status = { kind: 'next' | 'done'; text: string } | null;

/** "Next · in 4 days" on the next upcoming milestone, "Done" on past ones. Worked out on the visitor's device. */
function useStatuses(milestones: Milestone[]): Status[] {
  const [statuses, setStatuses] = useState<Status[]>(() => milestones.map(() => null));
  useEffect(() => {
    let nextFound = false;
    setStatuses(milestones.map(m => {
      const days = daysUntil(m.date);
      if (days < 0) return { kind: 'done', text: 'Done' };
      if (!nextFound) {
        nextFound = true;
        return { kind: 'next', text: days === 0 ? 'Next · today' : days === 1 ? 'Next · tomorrow' : `Next · in ${days} days` };
      }
      return null;
    }));
  }, [milestones]);
  return statuses;
}

export default function Timeline({ id, props, globals }: BlockProps<typeof block>) {
  const milestones = need(globals, 'key-dates') as Milestone[];
  const root = useRef<HTMLElement>(null);
  const statuses = useStatuses(milestones);

  useGSAP(() => {
    const sec = root.current!;
    const tl = sec.querySelector<HTMLElement>('.timeline')!;
    const svg = tl.querySelector<SVGSVGElement>('.tl-snake')!;
    const track = svg.querySelector<SVGPathElement>('.tl-snake-track')!;
    const fill = svg.querySelector<SVGPathElement>('.tl-snake-fill')!;
    const vFill = tl.querySelector<HTMLElement>('.tl-fill')!;
    const items = Array.from(tl.querySelectorAll<HTMLElement>('.tl-item'));
    let fracs: number[] = [], total = 1, wide = false, last = 0;

    // Flipped S on wide screens: left to right, down on the right, right to left, down on the left, left to right.
    function layout() {
      const W = tl.clientWidth;
      wide = W >= 820;
      tl.classList.toggle('is-snake', wide);
      if (!wide) {
        items.forEach(i => { i.style.left = i.style.top = ''; });
        tl.style.height = '';
        // the vertical line runs from the first marker to the last
        const first = items[0].offsetTop + 14, lastDot = items[items.length - 1].offsetTop + 14;
        const span = Math.max(lastDot - first, 1);
        tl.querySelectorAll<HTMLElement>('.tl-track, .tl-fill').forEach(l => { l.style.top = first + 'px'; l.style.bottom = 'auto'; l.style.height = span + 'px'; });
        fracs = items.map(i => (i.offsetTop + 14 - first) / span);
        return;
      }
      tl.querySelectorAll<HTMLElement>('.tl-track, .tl-fill').forEach(l => { l.style.top = l.style.bottom = l.style.height = ''; });
      const r = 104, y0 = 14, y = (k: number) => y0 + k * 2 * r;
      const xL = r + 14, xR = Math.max(Math.round(W * .55), xL + 360);
      // two stops per row, as many rows as the dates need; odd rows run right to left
      const rows = Math.ceil(items.length / 2);
      const stops: [number, number][] = items.map((_, i) => {
        const row = Math.floor(i / 2), first = i % 2 === 0;
        return [row, row % 2 === 0 ? (first ? xL : xR) : (first ? xR : xL)];
      });
      const arc = Math.PI * r;
      const rowStart = (k: number) => (k === 0 ? 0 : (W - r) + (k - 1) * (W - 2 * r) + k * arc);
      const along = (row: number, x: number) => rowStart(row) + (row % 2 === 0 ? x - (row === 0 ? 0 : r) : (W - r) - x);
      // the path snakes down the rows and ends at the last date, not at the edge
      let d = `M 0 ${y(0)}`;
      for (let k = 0; k < rows - 1; k++) {
        d += k % 2 === 0
          ? ` H ${W - r} A ${r} ${r} 0 0 1 ${W - r} ${y(k + 1)}`
          : ` H ${r} A ${r} ${r} 0 0 0 ${r} ${y(k + 1)}`;
      }
      const [lastRow, lastX] = stops[stops.length - 1];
      d += ` H ${lastX}`;
      track.setAttribute('d', d);
      fill.setAttribute('d', d);
      svg.setAttribute('height', String(y(lastRow) + 20));
      total = along(lastRow, lastX);
      fracs = stops.map(([row, x], i) => {
        items[i].style.left = x + 'px';
        items[i].style.top = y(row) + 'px';
        return along(row, x) / total;
      });
      tl.style.height = (y(lastRow) + 150) + 'px';
      fill.style.strokeDasharray = String(total);
    }

    function render(p: number) {
      last = p;
      if (wide) fill.style.strokeDashoffset = String(total * (1 - p));
      else vFill.style.transform = `scaleY(${p})`;
      items.forEach((it, i) => it.classList.toggle('is-on', p >= fracs[i] - .004));
    }

    layout();
    render(0);
    let rt: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { layout(); render(last); ScrollTrigger.refresh(); }, 120); });
    ro.observe(tl);

    const mm = gsap.matchMedia();
    mm.add(MOTION_REDUCED, () => render(1));
    mm.add(MOTION_OK, () => {
      sec.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => gsap.from(el, {
        y: 24, autoAlpha: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      // the path draws with scroll; markers light as it reaches them
      const prog = { p: 0 };
      gsap.to(prog, { p: 1, ease: 'none', onUpdate: () => render(prog.p),
        scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 75%', scrub: .6 } });
      items.forEach(item => gsap.from(item.querySelectorAll('.tl-meta, h3, p'), {
        y: 12, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .06, clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: item, start: 'top 90%', once: true } }));
    });
    return () => { ro.disconnect(); clearTimeout(rt); };
  }, { scope: root });

  return (
    <section ref={root} className="dates band" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <div className="timeline">
          <svg className="tl-snake" aria-hidden="true"><path className="tl-snake-track" /><path className="tl-snake-fill" /></svg>
          <span className="tl-track" aria-hidden="true" /><span className="tl-fill" aria-hidden="true" />
          <ol>
            {milestones.map((m, i) => {
              const st = statuses[i];
              return (
                <li key={m.date + m.title} className={`tl-item${m.key ? ' is-key' : ''}`}>
                  <span className="tl-dot" aria-hidden="true" />
                  <div className={`tl-body${st?.kind === 'done' ? ' is-past' : ''}`}>
                    <div className="tl-meta">
                      <time dateTime={m.date}>{m.label}</time>
                      <span className={`tl-status${st ? ` is-${st.kind}` : ''}`}>{st?.text ?? ''}</span>
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
