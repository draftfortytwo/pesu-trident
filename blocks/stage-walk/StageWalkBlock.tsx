import type block from './schema';
import type { BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import StageWalk from '@/components/submission/StageWalk';

export default function StageWalkBlock({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="band sub-stages" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <StageWalk
          stages={props.stages}
          head={<>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </>}
        />
      </div>
    </section>
  );
}
