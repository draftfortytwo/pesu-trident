import type block from './schema';
import { need, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import AddToCalendar from '@/components/submission/AddToCalendar';

export default function AuthorDates({ id, props, globals }: BlockProps<typeof block>) {
  const milestones = need(globals, 'key-dates');
  const items = props.dates.flatMap(d => {
    const m = milestones.find(x => x.date === d.date);
    return m ? [{ ...m, title: d.title }] : [];
  });
  return (
    <section className="band sub-dates" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal><RichText text={props.intro} /></p>
        </div>
        <ol className="date-strip" data-stagger>
          {items.map(m => (
            <li key={m.date + m.title} className={m.key ? 'is-key' : undefined}>
              <time dateTime={m.date}>{m.label}</time>
              <span>{m.title}</span>
              <AddToCalendar align="right" date={m.date} title={m.title} details={m.text} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
