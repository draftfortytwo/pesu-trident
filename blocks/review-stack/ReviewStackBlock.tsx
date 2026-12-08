import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import ReviewStack from '@/components/ReviewStack';

export default function ReviewStackBlock({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band cfp-review" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <ReviewStack
          items={props.items}
          head={<>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </>}
        />
      </div>
    </section>
  );
}
