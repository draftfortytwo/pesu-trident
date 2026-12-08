'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import type { Programme, Session, Track } from '@/content/site';
import { TrackIcon } from '@/components/Icons';
import PillScroller from '@/components/PillScroller';
import AddToCalendar from '@/components/submission/AddToCalendar';

const TYPE_LABEL: Record<Session['type'], string> = {
  registration: 'Registration', ceremony: 'Ceremony', keynote: 'Keynote', papers: 'Paper session',
  posters: 'Posters', panel: 'Panel', break: 'Break', social: 'Social',
};

const fmtDay = (d: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(new Date(`${d}T00:00:00Z`));

/** The current date and time in IST, as "YYYY-MM-DD" and "HH:MM". */
function nowIST() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find(p => p.type === t)!.value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, time: `${get('hour')}:${get('minute')}` };
}

export default function ScheduleBoard({ schedule, tracks }: { schedule: Programme; tracks: Track[] }) {
  const { days, venue } = schedule;
  const [day, setDay] = useState(0);
  const [track, setTrack] = useState<string | null>(null);
  const [now, setNow] = useState<{ date: string; time: string } | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const first = useRef(true);

  // during the conference: open today's tab and keep the "now" marker current
  useEffect(() => {
    const tick = () => setNow(nowIST());
    tick();
    const today = days.findIndex(d => d.date === nowIST().date);
    if (today >= 0) setDay(today);
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [days]);

  const current = days[Math.min(day, days.length - 1)];
  const isToday = now?.date === current.date;

  // sessions sharing a start time run in parallel, so group them into slots
  const slots = useMemo(() => {
    const visible = current.sessions.filter(s => !track || s.type !== 'papers' || s.track === track);
    const map = new Map<string, Session[]>();
    visible.forEach(s => map.set(s.start, [...(map.get(s.start) ?? []), s]));
    return [...map.entries()].map(([start, items]) => ({ start, end: items[0].end, items }));
  }, [current, track]);

  // fade the timeline in again whenever the day or filter changes
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(list.current!.children, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
  }, { dependencies: [day, track], scope: list });

  const pick = (i: number) => {
    setDay(i);
    const bar = document.getElementById('programme');
    if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sched" id="programme">
      <div className="sched-bar">
        <div className="wrap sched-bar-inner">
          <div className="sched-tabs" role="tablist" aria-label="Conference days">
            {days.map((d, i) => (
              <button
                key={d.date} type="button" role="tab" id={`tab-${i}`} aria-controls="sched-panel"
                aria-selected={day === i} className="sched-tab" onClick={() => pick(i)}
              >
                <span className="sched-tab-label">{d.label}{now?.date === d.date && <em>Today</em>}</span>
                <span className="sched-tab-date">{fmtDay(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              </button>
            ))}
          </div>
          <PillScroller className="sched-filter-wrap">
          <div className="sched-filter" role="group" aria-label="Filter paper sessions by track">
            <button type="button" className="chip" aria-pressed={track === null} onClick={() => setTrack(null)}>All tracks</button>
            {tracks.map(t => (
              <button key={t.id} type="button" className="chip" aria-pressed={track === t.id} onClick={() => setTrack(track === t.id ? null : t.id)} title={t.name}>
                <TrackIcon kind={t.icon} /> Track {t.id}
              </button>
            ))}
          </div>
          </PillScroller>
        </div>
      </div>

      <div className="wrap" id="sched-panel" role="tabpanel" aria-labelledby={`tab-${day}`}>
        <div className="sched-day-head">
          <h3>{fmtDay(current.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
          <p>{current.theme}</p>
        </div>

        <ol className="sched-list" ref={list}>
          {slots.map(slot => {
            const live = isToday && now!.time >= slot.start && now!.time < slot.end;
            const past = (isToday && now!.time >= slot.end) || (now !== null && now.date > current.date);
            const isBreak = slot.items.every(s => s.type === 'break');
            return (
              <li key={slot.start} className={`sched-slot${isBreak ? ' is-break' : ''}${live ? ' is-live' : ''}${past ? ' is-past' : ''}`}>
                <div className="sched-time">
                  <time>{slot.start}</time><span>{slot.end}</span>
                  {live && <b className="sched-live">Happening now</b>}
                </div>
                {isBreak ? (
                  <p className="sched-break">{slot.items[0].title}</p>
                ) : (
                  <div className={`sched-cards${slot.items.length > 1 ? ' is-parallel' : ''}`}>
                    {slot.items.map(s => {
                      const t = s.track ? tracks.find(x => x.id === s.track) : null;
                      return (
                        <article key={s.title} className={`sched-card sched-card--${s.type}`}>
                          <div className="sched-card-top">
                            <span className="sched-type">{TYPE_LABEL[s.type]}</span>
                            <AddToCalendar compact align="right" date={current.date} start={s.start} end={s.end}
                              title={s.title} location={[s.room, venue.name].filter(Boolean).join(', ')} details={t ? `Track ${t.id}: ${t.name}` : s.note ?? ''} />
                          </div>
                          <h4>{s.title}</h4>
                          {t && <p className="sched-track"><TrackIcon kind={t.icon} /> Track {t.id} · {t.name}</p>}
                          {s.note && <p className="sched-note">{s.note}</p>}
                          {s.room && <p className="sched-room">{s.room}</p>}
                        </article>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
