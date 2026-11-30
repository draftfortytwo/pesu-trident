import type { Metadata } from 'next';
import Link from 'next/link';
import { conference, schedule } from '@/content/site';
import { Arrow } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';
import ScheduleBoard from '@/components/schedule/ScheduleBoard';
import AddToCalendar from '@/components/submission/AddToCalendar';
import Cta from '@/components/sections/Cta';

export const metadata: Metadata = {
  title: 'Schedule',
  description: `The programme for ${conference.short} ${conference.year}, ${conference.dates} at ${schedule.venue.name}: keynotes, paper sessions by track, posters and panels.`,
};

export default function Schedule() {
  const { venue } = schedule;
  return (
    <PageReveal>
      <section className="page-hero sched-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Schedule</span></nav>
          <div className="cfp-hero-grid">
            <div>
              <p className="eyebrow" data-reveal>Schedule</p>
              <h1 className="statement" data-reveal>Three days at <strong>PES University.</strong></h1>
              <p className="sec-intro" data-reveal>
                Keynotes, paper sessions for each of the four tracks, a work-in-progress and poster session, and panels, all in person at the RR Campus in Bengaluru.
              </p>
              {schedule.provisional && <p className="sched-provisional" data-reveal>{schedule.provisionalNote}</p>}
            </div>
            <aside className="sub-status sched-venue" data-reveal>
              <p className="sub-status-label">Venue</p>
              <p className="sched-venue-name">{venue.name}</p>
              <p className="sched-venue-address">{venue.address}</p>
              <dl className="sub-status-dates">
                <div><dt>Dates</dt><dd>{conference.dates}</dd></div>
                <div><dt>Format</dt><dd>In person</dd></div>
              </dl>
              <div className="sched-venue-actions">
                <a className="btn btn--solid" href={venue.maps} target="_blank" rel="noopener noreferrer">Get directions <Arrow /></a>
                <AddToCalendar date={schedule.firstDay} endDate={schedule.lastDay} title="Conference" location={`${venue.name}, ${venue.address}`}
                  details={conference.fullName} align="right" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="band sched-band" aria-label="Programme">
        <ScheduleBoard />
      </section>

      <Cta />
    </PageReveal>
  );
}
