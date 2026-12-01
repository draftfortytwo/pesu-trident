import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import ValuesPanels from '@/components/blocks/ValuesPanels';

export default function Values({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        <h2 id={titleId} className="eyebrow vv-values-label" data-reveal>{props.heading}</h2>
        <div data-reveal><ValuesPanels values={props.values} /></div>
      </div>
    </section>
  );
}
