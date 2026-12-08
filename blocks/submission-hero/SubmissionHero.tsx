import type block from './schema';
import { need, SmartLink, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import HeroLattice from '@/components/blocks/HeroLattice';
import SubmitStatus from '@/components/submission/SubmitStatus';
import { Arrow } from '@/components/Icons';

export default function SubmissionHero({ id, props, globals }: BlockProps<typeof block>) {
  return (
    <section className="page-hero sub-hero has-lattice" id={id}>
      <HeroLattice />
      <div className="wrap">
        <div className="cfp-hero-grid">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h1 className="statement" data-reveal><RichText text={props.statement} /></h1>
            <p className="sec-intro" data-reveal>{props.intro}</p>
            <div className="cfp-actions" data-reveal>
              <SmartLink className="btn btn--solid" href={props.primary.href}>{props.primary.label} <Arrow /></SmartLink>
              <SmartLink className="btn btn--ghost" href={props.secondary.href}>{props.secondary.label}</SmartLink>
            </div>
          </div>
          <SubmitStatus conference={need(globals, 'conference')} cmt={need(globals, 'links').cmt} />
        </div>
      </div>
    </section>
  );
}
