'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { conference } from '@/content/site';

type Props = {
  date: string;          // YYYY-MM-DD; all-day unless start/end are given
  endDate?: string;      // last day of a multi-day all-day event
  start?: string;        // HH:MM, IST
  end?: string;          // HH:MM, IST
  location?: string;
  title: string;         // e.g. "Paper deadline"
  details?: string;
  compact?: boolean;     // icon-only trigger
  align?: 'left' | 'right';
};

const ymd = (d: Date) => d.toISOString().slice(0, 10);
const nextDay = (date: string) => { const d = new Date(`${date}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1); return ymd(d); };

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect className="cal-body" x="3" y="4.5" width="14" height="12.5" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 2.8v3.2M13 2.8v3.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path className="cal-marks" d="M3 8.5h14M10 11v4M8 13h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** "Add to calendar" button with a small menu: Google, Outlook, or an .ics file for Apple and everything else. */
export default function AddToCalendar({ date, endDate, start, end: endTime, location = '', title, details = '', compact, align = 'left' }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const name = `${conference.short} ${conference.year}: ${title}`;
  const compactDate = (d: string) => d.replace(/-/g, '');
  const timed = Boolean(start && endTime);
  // IST is UTC+5:30 all year
  const utc = (d: string, t: string) => new Date(`${d}T${t}:00+05:30`).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const end = nextDay(endDate ?? date);

  const gDates = timed ? `${utc(date, start!)}/${utc(date, endTime!)}` : `${compactDate(date)}/${compactDate(end)}`;
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(name)}&dates=${gDates}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  const outlook = timed
    ? `https://outlook.live.com/calendar/0/action/compose?subject=${encodeURIComponent(name)}&startdt=${encodeURIComponent(`${date}T${start}:00+05:30`)}&enddt=${encodeURIComponent(`${date}T${endTime}:00+05:30`)}&body=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`
    : `https://outlook.live.com/calendar/0/action/compose?subject=${encodeURIComponent(name)}&startdt=${date}&enddt=${end}&allday=true&body=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

  const downloadIcs = () => {
    const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PESU TRIDENT//Dates//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${compactDate(date)}${start ? start.replace(':', '') : ''}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}@pesu-trident`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}`,
      timed ? `DTSTART:${utc(date, start!)}` : `DTSTART;VALUE=DATE:${compactDate(date)}`,
      timed ? `DTEND:${utc(date, endTime!)}` : `DTEND;VALUE=DATE:${compactDate(end)}`,
      `SUMMARY:${esc(name)}`,
      details ? `DESCRIPTION:${esc(details)}` : '',
      location ? `LOCATION:${esc(location)}` : '',
      'END:VEVENT', 'END:VCALENDAR',
    ].filter(Boolean).join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setOpen(false);
  };

  return (
    <div className={`atc${compact ? ' atc--compact' : ''}${align === 'right' ? ' atc--right' : ''}`} ref={root}>
      <button
        type="button"
        className="atc-btn"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={compact ? `Add ${title} to calendar` : undefined}
        onClick={() => setOpen(o => !o)}
      >
        <CalendarIcon />{!compact && <span>Add to calendar</span>}
      </button>
      {open && (
        <div className="atc-menu" id={menuId}>
          <a href={google} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Google Calendar</a>
          <a href={outlook} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Outlook</a>
          <button type="button" onClick={downloadIcs}>Apple and others (.ics)</button>
        </div>
      )}
    </div>
  );
}
