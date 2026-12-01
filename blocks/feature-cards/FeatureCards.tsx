import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';
import { Arrow } from '@/components/Icons';

export default function FeatureCards({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = props.heading ? `${id}-title` : undefined;
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        {(props.heading || props.statement) && (
          <div className="sec-head blk-head">
            <div>
              {props.heading && <h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2>}
              {props.statement && <p className="statement" data-reveal><RichText text={props.statement} /></p>}
            </div>
          </div>
        )}
        <div className={`fc-grid fc-grid--${Math.min(props.cards.length, 4)}`} data-stagger>
          {props.cards.map(c => (
            <article key={c.code} className={`fc-card${c.photo ? ' has-photo' : ''}`}>
              {c.photo && <img className="fc-photo" src={c.photo.src} alt={c.photo.alt} width={c.photo.width} height={c.photo.height} loading="lazy" />}
              {c.logo
                ? <img className="fc-logo" src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} loading="lazy" />
                : <p className="fc-code">{c.code}</p>}
              <h3>{c.title}</h3>
              <p className="fc-text">{c.text}</p>
              {c.link && (
                <a className="btn btn--solid fc-link" href={c.link} {...(c.link.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {c.linkLabel || 'Learn more'} <Arrow />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
