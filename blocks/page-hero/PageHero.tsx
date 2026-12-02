import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import RichText from '@/components/RichText';
import HeroLattice from '@/components/blocks/HeroLattice';
import { Arrow, ArrowNE } from '@/components/Icons';

export default function PageHero({ id, props }: BlockComponentProps<z.infer<typeof block.props>>) {
  return (
    <section className={`page-hero com-hero${props.pattern ? ' has-lattice' : ''}`} id={id}>
      {props.pattern && <HeroLattice />}
      <div className="wrap">
        <div className="com-hero-text">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h1 className="statement" data-reveal><RichText text={props.statement} /></h1>
            {props.intro?.split(/\n\s*\n/).map((para, i) => <p key={i} className="sec-intro" data-reveal>{para}</p>)}
            {props.link && props.linkLabel && (() => {
              const external = /^https?:\/\//.test(props.link);
              return (
                <p className="ph-action" data-reveal>
                  <a className="btn btn--solid" href={props.link} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                    {props.linkLabel} {external ? <ArrowNE /> : <Arrow />}
                  </a>
                </p>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
