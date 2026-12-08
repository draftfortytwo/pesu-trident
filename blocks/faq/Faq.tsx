import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import FaqItem from '@/components/submission/FaqItem';

export default function Faq({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band sub-faq" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap faq-grid">
        <div>
          <p className="eyebrow" data-reveal>{props.eyebrow}</p>
          <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
        </div>
        <div className="faq-list" data-stagger>
          {props.items.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
}
