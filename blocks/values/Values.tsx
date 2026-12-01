import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import ValuesPanels from '@/components/blocks/ValuesPanels';
import ScrollCompass from '@/components/blocks/ScrollCompass';

export default function Values({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  return (
    <section className={`band blk-band blk-band--${props.background}${props.backgroundImage ? ' has-art' : ''}${props.compass ? ' has-compass' : ''}`} id={id} aria-labelledby={titleId}>
      {props.backgroundImage && <img className="blk-art" src={props.backgroundImage.src} alt="" width={props.backgroundImage.width} height={props.backgroundImage.height} loading="lazy" aria-hidden="true" />}
      {props.compass && <ScrollCompass />}
      <div className="wrap blk-art-content">
        <h2 id={titleId} className="eyebrow vv-values-label" data-reveal>{props.heading}</h2>
        <div data-reveal><ValuesPanels values={props.values} /></div>
      </div>
    </section>
  );
}
