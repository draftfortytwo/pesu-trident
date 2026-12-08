import type block from './schema';
import { need, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import HeroLattice from '@/components/blocks/HeroLattice';
import AddToCalendar from '@/components/submission/AddToCalendar';
import { Arrow } from '@/components/Icons';

export default function ScheduleHero({ id, props, globals }: BlockProps<typeof block>) {
  const schedule = need(globals, 'programme');
  const conference = need(globals, 'conference');
  const { venue } = schedule;
  return (
    <section className="page-hero sched-hero has-lattice" id={id}>
      <HeroLattice />
      <div className="wrap">
        <div className="cfp-hero-grid">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h1 className="statement" data-reveal><RichText text={props.statement} /></h1>
            <p className="sec-intro" data-reveal>{props.intro}</p>
            {schedule.provisional && <p className="sched-provisional" data-reveal>{schedule.provisionalNote}</p>}
          </div>
          <aside className="sub-status sched-venue" data-reveal>
            <p className="sub-status-label">{props.venueLabel}</p>
            <p className="sched-venue-name">{venue.name}</p>
            <p className="sched-venue-address">{venue.address}</p>
            <dl className="sub-status-dates">
              <div><dt>Dates</dt><dd>{conference.dates}</dd></div>
              <div><dt>Format</dt><dd>{props.format}</dd></div>
            </dl>
            <div className="sched-venue-actions">
              <a className="btn btn--solid" href={venue.maps} target="_blank" rel="noopener noreferrer">{props.directions} <Arrow /></a>
              <AddToCalendar date={schedule.firstDay} endDate={schedule.lastDay} title="Conference" location={`${venue.name}, ${venue.address}`}
                details={conference.fullName} align="right" />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
