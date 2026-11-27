import type { Track } from '@/content/site';

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ArrowNE({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Track icons. Shapes marked "f" fill navy on hover; details marked "d" turn white. */
export function TrackIcon({ kind }: { kind: Track['icon'] }) {
  return (
    <svg className="track-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'shield' && (<>
        <path className="f" d="M16 3l10 4v8c0 6.5-4.3 11.2-10 14-5.7-2.8-10-7.5-10-14V7z" />
        <path className="d" d="M11.5 16l3.2 3.2L21 12.8" />
      </>)}
      {kind === 'grid' && (<>
        <rect className="f" x="4" y="4" width="9" height="9" rx="1.5" />
        <rect className="f" x="19" y="4" width="9" height="9" rx="1.5" />
        <rect className="f" x="4" y="19" width="9" height="9" rx="1.5" />
        <rect className="f" x="19" y="19" width="9" height="9" rx="1.5" />
        <path d="M13 8.5h6M8.5 13v6M23.5 13v6M13 23.5h6" />
      </>)}
      {kind === 'chip' && (<>
        <rect className="f" x="8" y="8" width="16" height="16" rx="2" />
        <rect className="d" x="12.5" y="12.5" width="7" height="7" rx="1" />
        <path d="M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4" />
      </>)}
      {kind === 'globe' && (<>
        <circle className="f" cx="16" cy="16" r="12" />
        <path className="d" d="M4 16h24M16 4c3.5 3.6 5 7.6 5 12s-1.5 8.4-5 12c-3.5-3.6-5-7.6-5-12s1.5-8.4 5-12z" />
      </>)}
    </svg>
  );
}
