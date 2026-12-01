import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';

export default function StatStrip({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  return (
    <section className={`band blk-band blk-band--${props.background} stat-band`} id={id}>
      <div className="wrap">
        <dl className={`stat-strip stat-strip--${props.items.length}`} data-stagger>
          {props.items.map(it => (
            <div key={it.value + it.label} className="stat">
              <dt>{it.label}</dt>
              <dd>{it.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
