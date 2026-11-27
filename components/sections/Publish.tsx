'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { submissionSteps, links } from '@/content/site';
import { Arrow, ArrowNE } from '../Icons';
import { gsap, useGSAP, MOTION_OK, MOTION_REDUCED } from '@/lib/gsap';

export default function Publish() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const sec = root.current!;
    const wrap = sec.querySelector<HTMLElement>('.steps-wrap')!;
    const line = wrap.querySelector<HTMLElement>('.steps-line')!;
    const fillEl = wrap.querySelector<HTMLElement>('.steps-line-fill')!;
    const steps = Array.from(wrap.querySelectorAll<HTMLElement>('.step'));
    const vertical = () => matchMedia('(max-width: 960px)').matches;

    // the connecting line runs exactly from the first circle to the last (layout positions, not animated ones)
    const place = () => {
      const centre = (st: HTMLElement) => {
        const n = st.querySelector<HTMLElement>('.step-num')!;
        return [st.offsetLeft + n.offsetLeft + n.offsetWidth / 2, st.offsetTop + n.offsetTop + n.offsetHeight / 2];
      };
      const [ax, ay] = centre(steps[0]), [bx, by] = centre(steps[steps.length - 1]);
      Object.assign(line.style, Math.abs(by - ay) > Math.abs(bx - ax)
        ? { left: ax - 1 + 'px', top: ay + 'px', width: '2px', height: by - ay + 'px' }
        : { left: ax + 'px', top: ay - 1 + 'px', width: bx - ax + 'px', height: '2px' });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);

    const mm = gsap.matchMedia();
    mm.add(MOTION_REDUCED, () => {
      steps.forEach(st => st.classList.add('is-on', 'is-shown'));
      fillEl.style.transform = 'none';
    });
    mm.add(MOTION_OK, () => {
      sec.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => gsap.from(el, {
        y: 24, autoAlpha: 0, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      // tied to scroll: the line extends and each step appears as it is reached
      wrap.classList.add('is-scrubbed');
      const n = steps.length, prog = { p: 0 };
      const render = (p: number) => {
        fillEl.style.transform = vertical() ? `scaleY(${p})` : `scaleX(${p})`;
        steps.forEach((st, i) => {
          const reached = p >= i / (n - 1) - .001;
          st.classList.toggle('is-shown', reached || (i === 0 && p > 0));
          st.classList.toggle('is-on', reached);
        });
      };
      gsap.to(prog, { p: 1, ease: 'none', onUpdate: () => render(prog.p),
        scrollTrigger: { trigger: wrap, start: 'top 88%', end: () => (vertical() ? 'bottom 80%' : 'top 45%'), scrub: .5, invalidateOnRefresh: true,
          onEnter: () => render(Math.max(prog.p, .0001)) } });
      return () => wrap.classList.remove('is-scrubbed');
    });
    return () => ro.disconnect();
  }, { scope: root });

  return (
    <section ref={root} className="publish band" aria-labelledby="publish-title">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>Publication and submission</p>
            <h2 id="publish-title" className="statement" data-reveal>Rigorous, original, <strong>presented in person.</strong></h2>
          </div>
          <p className="sec-intro" data-reveal>Accepted and presented papers will be submitted to IEEE for possible inclusion in IEEE Xplore. Papers that are not presented at the conference are not included.</p>
        </div>
        <div className="steps-wrap">
          <span className="steps-line" aria-hidden="true"><span className="steps-line-fill" /></span>
          <ol className="steps">
            {submissionSteps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}{s.strong ? (<> <b>{s.strong}</b>{s.after}</>) : null}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="publish-actions" data-reveal>
          <Link className="btn btn--solid" href="/submission">Submission guidelines <Arrow /></Link>
          <a className="text-link" href={links.ieeeTemplates} target="_blank" rel="noopener">IEEE conference templates <ArrowNE /></a>
        </div>
      </div>
    </section>
  );
}
