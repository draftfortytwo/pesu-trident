import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';
import ValuesPanels from '@/components/blocks/ValuesPanels';

export default function VisionValues({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className="wrap vv">
        <div className={`vv-top${props.portrait ? ' has-portrait' : ''}`}>
        <div className="vv-vision">
          <h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2>
          {props.quote && (
            <blockquote className="vv-quote" data-reveal>
              <p>{props.quote}</p>
            </blockquote>
          )}
          {props.visionText && <p className={`sec-intro vv-text${props.quote ? '' : ' vv-text--lead'}`} data-reveal>{props.visionText}</p>}
        </div>
          {props.portrait && (
            <figure className="vv-portrait" data-reveal>
              <img src={props.portrait.image.src} alt={props.portrait.image.alt} width={props.portrait.image.width} height={props.portrait.image.height} loading="lazy" />
              <figcaption>
                <b>{props.portrait.name}</b>
                {props.portrait.caption && <span>{props.portrait.caption}</span>}
              </figcaption>
            </figure>
          )}
        </div>
        {props.values && props.values.length > 0 && (
          <div className="vv-values">
            {props.valuesTitle && <h3 className="eyebrow vv-values-label" data-reveal>{props.valuesTitle}</h3>}
            <div data-reveal><ValuesPanels values={props.values} /></div>
            {props.note && <p className="vv-note" data-reveal><RichText text={props.note} /></p>}
          </div>
        )}
      </div>
    </section>
  );
}
