import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import PersonCard from '@/components/committee/PersonCard';

export default function PeopleGrid({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  const titleId = props.heading ? `${id}-title` : undefined;
  return (
    <section className={`band com-band${props.background === 'ivory' ? ' com-band--alt' : ''}`} id={id} aria-labelledby={titleId}>
      <div className="wrap">
        {props.heading && (
          <div className="sec-head">
            <div><h2 id={titleId} className="eyebrow" data-reveal>{props.heading}</h2></div>
          </div>
        )}
        {props.groups.map((g, i) => (
          <div key={g.title ?? i}>
            {g.title && <h3 className="com-sub" data-reveal>{g.title}</h3>}
            <div className="com-grid com-grid--4" data-stagger>
              {g.people.map(p => (
                <PersonCard key={p.name} label={p.label}
                  p={{ name: p.name, role: p.role, org: p.org, tag: p.tag, photo: p.photo?.src }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
