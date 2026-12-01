import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';

export default function VisionValues({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = `${id}-title`;
  return (
    <section className={`band blk-band blk-band--${props.background}`} id={id} aria-labelledby={titleId}>
      <div className="wrap vv">
        <div className="vv-vision">
          <h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2>
          <blockquote className="vv-quote" data-reveal>
            <p>{props.quote}</p>
          </blockquote>
          {props.visionText && <p className="sec-intro vv-text" data-reveal>{props.visionText}</p>}
        </div>
        <div className="vv-values">
          {props.valuesTitle && <h3 className="vv-values-title" data-reveal>{props.valuesTitle}</h3>}
          <ul className="vv-list" data-stagger>
            {props.values.map(v => (
              <li key={v.word}>
                <span className="vv-letter" aria-hidden="true">{v.word.charAt(0)}</span>
                <span className="vv-word">
                  <b>{v.word}</b>
                  {v.text && <span>{v.text}</span>}
                </span>
              </li>
            ))}
          </ul>
          {props.note && <p className="vv-note" data-reveal><RichText text={props.note} /></p>}
        </div>
      </div>
    </section>
  );
}
