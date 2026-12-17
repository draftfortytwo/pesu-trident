/** The Submission checklist's ticks, shared between the checklist and the "Submit on Microsoft CMT" button. Kept in this browser only. */
export const CHECKLIST_KEY = 'trident-submission-checklist';
const TOTAL_KEY = 'trident-submission-checklist-total';
const EVENT = 'trident-checklist';

export type ChecklistState = { done: number; total: number };

export function readChecklist(): ChecklistState | null {
  try {
    const total = Number(localStorage.getItem(TOTAL_KEY));
    const done = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '[]');
    if (!total || !Array.isArray(done)) return null;
    return { done: done.length, total };
  } catch { return null; }
}

/** Called by the checklist whenever ticks change (and once on load) so the button can follow. */
export function announceChecklist(state: ChecklistState) {
  try { localStorage.setItem(TOTAL_KEY, String(state.total)); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent<ChecklistState>(EVENT, { detail: state }));
}

export function onChecklist(cb: (s: ChecklistState) => void) {
  const h = (e: Event) => cb((e as CustomEvent<ChecklistState>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
