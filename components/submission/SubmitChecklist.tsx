'use client';

import { useEffect, useState } from 'react';
import { submission } from '@/content/site';

const KEY = 'trident-submission-checklist';
const R = 52;
const C = 2 * Math.PI * R;

/** Pre-submission checklist. Ticks are remembered in this browser only. */
export default function SubmitChecklist() {
  const items = submission.checklist;
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (Array.isArray(saved)) setDone(saved.filter((id: string) => items.some(i => i.id === id)));
    } catch { /* storage unavailable: start empty */ }
  }, [items]);

  const save = (next: string[]) => {
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const toggle = (id: string) => save(done.includes(id) ? done.filter(x => x !== id) : [...done, id]);

  const n = done.length;
  const all = n === items.length;

  return (
    <div className={`checklist${all ? ' is-complete' : ''}`}>
      <div className="checklist-side">
        <div className="ring" role="img" aria-label={`${n} of ${items.length} checks done`}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="ring-track" cx="60" cy="60" r={R} />
            <circle className="ring-fill" cx="60" cy="60" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - n / items.length)} />
          </svg>
          <span><i><b>{n}</b>/{items.length}</i></span>
        </div>
        <p className="checklist-msg" aria-live="polite">
          {all ? <><strong>Ready to submit.</strong> Your paper meets every check.</> : n === 0 ? 'Tick each item as you check your paper.' : `${items.length - n} ${items.length - n === 1 ? 'check' : 'checks'} to go.`}
        </p>
        {n > 0 && <button type="button" className="checklist-reset" onClick={() => save([])}>Clear all</button>}
      </div>
      <ul className="checklist-items" data-stagger>
        {items.map(item => {
          const on = done.includes(item.id);
          return (
            <li key={item.id}>
              <label className={on ? 'is-on' : undefined}>
                <input type="checkbox" checked={on} onChange={() => toggle(item.id)} />
                <span className="box" aria-hidden="true">
                  <svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 7" /></svg>
                </span>
                <span className="txt">{item.text}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
