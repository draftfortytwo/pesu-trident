import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';

export default function Ethics({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band cfp-ethics" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
        </div>
        <ol className="ethics-list" data-stagger>
          {props.items.map((e, i) => (<li key={e}><span>{String(i + 1).padStart(2, '0')}</span>{e}</li>))}
        </ol>
        {props.note && (
          <div className="ack" data-reveal>
            {props.noteTitle && <h2>{props.noteTitle}</h2>}
            <p>{props.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}
