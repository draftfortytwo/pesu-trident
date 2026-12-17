import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import SubmitChecklist from '@/components/submission/SubmitChecklist';

export default function Checklist({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band sub-check" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <div data-reveal><SubmitChecklist items={props.items} note={props.note} /></div>
      </div>
    </section>
  );
}
