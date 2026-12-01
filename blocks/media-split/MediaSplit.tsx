import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';
import { Arrow } from '@/components/Icons';

export default function MediaSplit({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  const external = (href: string) => href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className={`wrap ms ms--${props.imageSide}`}>
        <div className="ms-text">
          <h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2>
          <p className="statement" data-reveal><RichText text={props.statement} /></p>
          {props.text && <p className="sec-intro" data-reveal>{props.text}</p>}
          {props.details && props.details.length > 0 && (
            <dl className="sub-status-dates ms-details" data-reveal>
              {props.details.map(d => <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>)}
            </dl>
          )}
          {props.buttons && props.buttons.length > 0 && (
            <div className="cfp-actions ms-actions" data-reveal>
              {props.buttons.map((b, i) => (
                <a key={b.label} className={`btn ${i === 0 ? 'btn--solid' : 'btn--ghost'}`} href={b.href} {...external(b.href)}>
                  {b.label}{i === 0 && <Arrow />}
                </a>
              ))}
            </div>
          )}
        </div>
        <figure className="ms-media" data-reveal>
          <img src={props.image.src} alt={props.image.alt} width={props.image.width} height={props.image.height} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
