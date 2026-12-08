import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import { Check, Cross } from '../_shared/icons';
import RichText from '@/components/RichText';

export default function FitCards({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band cfp-fit" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <div className="fit-grid" data-stagger>
          <div className="fit-card fit-card--yes">
            <h3>{props.yesTitle}</h3>
            <ul>{props.yes.map(x => <li key={x}><Check />{x}</li>)}</ul>
          </div>
          <div className="fit-card fit-card--no">
            <h3>{props.noTitle}</h3>
            <ul>{props.no.map(x => <li key={x}><Cross />{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
