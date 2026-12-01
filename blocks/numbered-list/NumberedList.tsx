import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';

export default function NumberedList({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        <div className="sec-head blk-head">
          <div>
            <h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2>
            {props.statement && <p className="statement" data-reveal><RichText text={props.statement} /></p>}
          </div>
        </div>
        <ol className={`nl-grid nl-grid--${Math.min(props.items.length, 3)}`} data-stagger>
          {props.items.map((it, i) => (
            <li key={i} className="nl-item">
              <span className="nl-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {it.title && <h3>{it.title}</h3>}
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
