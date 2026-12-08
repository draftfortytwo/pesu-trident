import type block from './schema';
import { SmartLink, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import HeroLattice from '@/components/blocks/HeroLattice';
import { Arrow } from '@/components/Icons';

export default function CfpHero({ id, props }: BlockProps<typeof block>) {
  return (
    <section className="page-hero cfp-hero has-lattice" id={id}>
      <HeroLattice />
      <div className="wrap">
        <div className="cfp-hero-grid">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h1 className="statement" data-reveal><RichText text={props.statement} /></h1>
            <div className="cfp-scope" data-reveal>
              {props.paragraphs.map(p => <p key={p}>{p}</p>)}
            </div>
          </div>
          <aside className="cfp-glance" data-reveal>
            <h2>{props.glanceTitle}</h2>
            <dl className="cfp-facts">
              {props.facts.map(f => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
            </dl>
            <div className="cfp-actions">
              <SmartLink className="btn btn--solid" href={props.primary.href}>{props.primary.label} <Arrow /></SmartLink>
              <SmartLink className="btn btn--ghost" href={props.secondary.href}>{props.secondary.label}</SmartLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
