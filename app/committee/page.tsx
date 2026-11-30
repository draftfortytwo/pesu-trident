import type { Metadata } from 'next';
import Link from 'next/link';
import { committee, conference, tracks } from '@/content/site';
import { Arrow, TrackIcon } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';
import PersonCard from '@/components/committee/PersonCard';
import Cta from '@/components/sections/Cta';

export const metadata: Metadata = {
  title: 'Committee',
  description: `The patrons, advisors, organising committee and track chairs of ${conference.short} ${conference.year}.`,
};

export default function Committee() {
  const c = committee;
  const index = [
    { href: '#patrons', label: 'Patrons', n: 1 + c.patrons.length },
    { href: '#advisors', label: 'Advisors', n: c.advisors.length },
    { href: '#organising', label: 'Organising committee', n: 1 + c.technical.length + c.roles.length },
    { href: '#track-chairs', label: 'Track chairs', n: tracks.length * 2 },
  ];

  return (
    <PageReveal>
      <section className="page-hero com-hero">
        <div className="wrap">
          <div className="cfp-hero-grid">
            <div>
              <p className="eyebrow" data-reveal>Committee</p>
              <h1 className="statement" data-reveal>The people behind <strong>TRIDENT.</strong></h1>
              <p className="sec-intro" data-reveal>
                {conference.short} {conference.year} is organised by PES University&apos;s Center for Information Security, Forensics and Cyber Resilience and its Center for Internet of Things, guided by the university&apos;s leadership and advisors from academia and IEEE.
              </p>
            </div>
            <aside className="sub-status com-index" data-reveal>
              <p className="sub-status-label">On this page</p>
              <ol>
                {index.map((g, i) => (
                  <li key={g.href}>
                    <a href={g.href}>
                      <span className="com-index-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="com-index-label">{g.label}</span>
                      <span className="com-index-count">{g.n}</span>
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* patrons */}
      <section className="band com-band" id="patrons" aria-labelledby="patrons-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Patrons</p>
              <h2 id="patrons-title" className="statement" data-reveal>Guided by the <strong>university&apos;s leadership.</strong></h2>
            </div>
          </div>
          <div data-reveal><PersonCard p={c.chiefPatron} label="Chief Patron" size="lg" /></div>
          <div className="com-grid com-grid--5" data-stagger>
            {c.patrons.map(p => <PersonCard key={p.name} p={p} label="Patron" />)}
          </div>
        </div>
      </section>

      {/* advisors */}
      <section className="band com-band com-band--alt" id="advisors" aria-labelledby="advisors-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Advisors</p>
              <h2 id="advisors-title" className="statement" data-reveal>Advice from <strong>academia and IEEE.</strong></h2>
            </div>
          </div>
          <div className="com-grid com-grid--4" data-stagger>
            {c.advisors.map(p => <PersonCard key={p.name} p={p} label="Advisor" />)}
          </div>
        </div>
      </section>

      {/* organising committee */}
      <section className="band com-band" id="organising" aria-labelledby="organising-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Organising committee</p>
              <h2 id="organising-title" className="statement" data-reveal>Running the <strong>conference.</strong></h2>
            </div>
          </div>
          <div data-reveal><PersonCard p={c.generalChair} label="General Chair" size="lg" /></div>

          <h3 className="com-sub" data-reveal>Technical Chair and Co-Chairs</h3>
          <div className="com-grid com-grid--4" data-stagger>
            {c.technical.map(p => <PersonCard key={p.name} p={p} />)}
          </div>

          <h3 className="com-sub" data-reveal>Publications and finance</h3>
          <div className="com-grid com-grid--4" data-stagger>
            {c.roles.map(p => <PersonCard key={p.name} p={p} />)}
          </div>
        </div>
      </section>

      {/* track chairs */}
      <section className="band com-band com-band--alt" id="track-chairs" aria-labelledby="track-chairs-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Track chairs</p>
              <h2 id="track-chairs-title" className="statement" data-reveal>Chairs for <strong>each track.</strong></h2>
            </div>
          </div>
          <ol className="com-tracks" data-stagger>
            {tracks.map(t => (
              <li key={t.id}>
                <Link href={`/tracks/${t.id}`} className="com-track">
                  <span className="com-track-id"><TrackIcon kind={t.icon} /><span>Track {t.id}</span></span>
                  <span className="com-track-name">{t.name}</span>
                  <span className="com-track-people">
                    <span><small>Chair</small>{t.chair}</span>
                    <span><small>Co-Chair</small>{t.coChair}</span>
                  </span>
                  <span className="com-track-go" aria-hidden="true"><Arrow /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta />
    </PageReveal>
  );
}
