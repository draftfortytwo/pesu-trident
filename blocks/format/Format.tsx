import type block from './schema';
import { SmartLink, type BlockProps } from '../_shared/ui';
import { Check } from '../_shared/icons';
import RichText from '@/components/RichText';
import { Arrow } from '@/components/Icons';

export default function Format({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band cfp-format" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="format-grid">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
            <ul className="format-list" data-stagger>
              {props.points.map(x => <li key={x}><Check />{x}</li>)}
            </ul>
          </div>
          <aside className="format-aside" data-reveal>
            {props.notes.map(n => (
              <div key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </div>
            ))}
            <SmartLink className="btn btn--solid" href={props.button.href}>{props.button.label} <Arrow /></SmartLink>
          </aside>
        </div>
      </div>
    </section>
  );
}
