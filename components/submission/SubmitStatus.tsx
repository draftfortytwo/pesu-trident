'use client';

import { useEffect, useState } from 'react';
import type { Globals } from '@/convergence.config';
import { daysUntil } from '@/lib/gsap';
import { Arrow } from '@/components/Icons';
import AddToCalendar from './AddToCalendar';
import { readChecklist, onChecklist, type ChecklistState } from '@/lib/checklist';

type Phase = 'soon' | 'open' | 'closed';

/** Deadline card for the Submission intro. Worked out in the browser so it never goes stale in the static HTML. */
export default function SubmitStatus({ conference, cmt }: { conference: Globals['conference']; cmt: string }) {
  const [state, setState] = useState<{ phase: Phase; days: number } | null>(null);

  useEffect(() => {
    const toOpen = daysUntil(conference.submissionsOpen);
    const toClose = daysUntil(conference.paperDeadline);
    if (toOpen > 0) setState({ phase: 'soon', days: toOpen });
    else if (toClose >= 0) setState({ phase: 'open', days: toClose });
    else setState({ phase: 'closed', days: 0 });
  }, [conference.submissionsOpen, conference.paperDeadline]);

  // the Submit button unlocks once every checklist item is ticked (if the page has no checklist, it stays open)
  const [check, setCheck] = useState<ChecklistState | null>(null);
  useEffect(() => { setCheck(readChecklist()); return onChecklist(setCheck); }, []);
  const ready = !check || check.done >= check.total;

  const phase = state?.phase;
  const label = phase === 'soon' ? 'Submissions open in' : phase === 'open' ? 'Days left to submit' : phase === 'closed' ? 'Submissions' : 'Paper deadline';
  const big = !state ? '' : phase === 'closed' ? 'Closed' : String(state.days);
  const unit = !state || phase === 'closed' ? '' : state.days === 1 ? 'day' : 'days';

  return (
    <aside className="sub-status" data-reveal>
      <p className="sub-status-label">{label}</p>
      <p className="sub-status-big" aria-live="polite">
        <b>{big || ' '}</b>{unit && <span>{unit}</span>}
      </p>
      <dl className="sub-status-dates">
        <div>
          <dt>Submissions open</dt>
          <dd>{conference.submissionsOpenLabel}<AddToCalendar compact align="right" date={conference.submissionsOpen} title="Submissions open" details="Full-length manuscripts are accepted on Microsoft CMT." /></dd>
        </div>
        <div>
          <dt>Paper deadline</dt>
          <dd>{conference.paperDeadlineLabel}<AddToCalendar compact align="right" date={conference.paperDeadline} title="Paper deadline" details="Last date to submit a full-length manuscript on Microsoft CMT." /></dd>
        </div>
      </dl>
      {phase === 'open' && cmt && ready ? (
        <a className="btn btn--solid" href={cmt} target="_blank" rel="noopener noreferrer">Submit on Microsoft CMT <Arrow /></a>
      ) : phase === 'open' && cmt ? (
        // locked until the checklist is done: a click takes them to it
        <span className="sub-lock">
          <a className="btn btn--solid is-disabled" href="#checklist" aria-disabled="true" aria-describedby="sub-lock-tip">
            Submit on Microsoft CMT
          </a>
          <span className="sub-lock-tip" id="sub-lock-tip" role="tooltip">
            Tick every checklist item first{check ? ` (${check.done} of ${check.total} done)` : ''}
          </span>
        </span>
      ) : (
        <span className="btn btn--solid is-disabled" aria-disabled="true">
          {phase === 'closed' ? 'Submissions have closed' : phase === 'open' ? 'CMT link coming soon' : `Opens ${conference.submissionsOpenLabel}`}
        </span>
      )}
    </aside>
  );
}
