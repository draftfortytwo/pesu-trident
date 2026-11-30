'use client';

import { useRef } from 'react';

/** A question that opens and closes smoothly: the answer's height eases open while the text fades up. */
export default function FaqItem({ q, a }: { q: string; a: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);

  const toggle = (e: React.MouseEvent) => {
    const d = details.current, b = body.current;
    if (!d || !b || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // native toggle
    e.preventDefault();
    anim.current?.cancel();
    const opening = !d.open || d.classList.contains('is-closing');
    const easing = 'cubic-bezier(.22,1,.36,1)';
    if (opening) {
      d.classList.remove('is-closing');
      d.open = true;
      const h = b.scrollHeight;
      anim.current = b.animate(
        [{ height: '0px', opacity: 0, transform: 'translateY(-6px)' }, { height: `${h}px`, opacity: 1, transform: 'none' }],
        { duration: 420, easing },
      );
    } else {
      const h = b.offsetHeight;
      d.classList.add('is-closing');
      anim.current = b.animate(
        [{ height: `${h}px`, opacity: 1, transform: 'none' }, { height: '0px', opacity: 0, transform: 'translateY(-6px)' }],
        { duration: 320, easing },
      );
      anim.current.onfinish = () => { d.open = false; d.classList.remove('is-closing'); };
    }
  };

  return (
    <details ref={details} className="faq">
      <summary onClick={toggle}>{q}<span className="faq-icon" aria-hidden="true" /></summary>
      <div ref={body} className="faq-body"><p>{a}</p></div>
    </details>
  );
}
