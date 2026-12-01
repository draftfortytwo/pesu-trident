import type { Person } from '@/content/site';
import PersonPhoto from './PersonPhoto';

/** Initials for the monogram: first and last word of the name, ignoring titles. */
function initials(name: string) {
  const words = name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '').split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

export default function PersonCard({ p, label, size = 'md' }: { p: Person; label?: string; size?: 'md' | 'lg' }) {
  return (
    <article className={`person person--${size}${p.tag ? ' has-tag' : ''}`}>
      {p.tag && <span className="person-tag">{p.tag}</span>}
      <div className="person-mono" aria-hidden="true">
        {p.photo ? <PersonPhoto src={p.photo} initials={initials(p.name)} /> : <span>{initials(p.name)}</span>}
      </div>
      <div className="person-text">
        {label && <p className="person-label">{label}</p>}
        <h3>{p.name}</h3>
        {p.role && <p className="person-role">{p.role}</p>}
        <p className="person-org">{p.org}</p>
      </div>
    </article>
  );
}
