import type { Metadata } from 'next';
import Link from 'next/link';
import { cfp, conference, tracks } from '@/content/site';
import { Arrow, TrackIcon } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';
import ReviewStack from '@/components/ReviewStack';
import TrackJumpNav from '@/components/TrackJumpNav';
import Cta from '@/components/sections/Cta';

export const metadata: Metadata = {
  title: 'Call for Papers',
  description: `Call for papers for ${conference.short} ${conference.year}: scope, the four tracks and their topics, the review process, paper format and the code of ethics.`,
};

const facts = [
  { label: 'Paper deadline', value: conference.paperDeadlineLabel },
  { label: 'Length and format', value: 'Six pages, IEEE' },
  { label: 'Review', value: 'Double-blind' },
  { label: 'Submit through', value: 'Microsoft CMT' },
];

function Check() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Cross() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 6.5l7 7M13.5 6.5l-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
}

export default function CallForPapers() {
  return (
    <PageReveal>
      {/* intro */}
      <section className="page-hero cfp-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Call for Papers</span></nav>
          <div className="cfp-hero-grid">
            <div>
              <p className="eyebrow" data-reveal>Call for papers</p>
              <h1 className="statement" data-reveal>Original research for <strong>trusted, resilient systems.</strong></h1>
              <div className="cfp-scope" data-reveal>
                {cfp.scope.map(p => <p key={p}>{p}</p>)}
              </div>
            </div>
            <aside className="cfp-glance" data-reveal>
              <h2>At a glance</h2>
              <dl className="cfp-facts">
                {facts.map(f => (<div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>))}
              </dl>
              <div className="cfp-actions">
                <Link className="btn btn--solid" href="/submission">Submission guidelines <Arrow /></Link>
                <Link className="btn btn--ghost" href="/#dates-title">Important dates</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* what we're looking for */}
      <section className="band cfp-fit" aria-labelledby="fit-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="sec-num" aria-hidden="true" data-parallax>01</span>
              <p className="eyebrow eyebrow--plain" data-reveal>What we&apos;re looking for</p>
              <h2 id="fit-title" className="statement" data-reveal>A clear technical <strong>contribution.</strong></h2>
            </div>
            <p className="sec-intro" data-reveal>{cfp.primaryArea}</p>
          </div>
          <div className="fit-grid" data-stagger>
            <div className="fit-card fit-card--yes">
              <h3>Welcome</h3>
              <ul>{cfp.welcome.map(x => <li key={x}><Check />{x}</li>)}</ul>
            </div>
            <div className="fit-card fit-card--no">
              <h3>Declined, regardless of topic</h3>
              <ul>{cfp.declined.map(x => <li key={x}><Cross />{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* tracks in full */}
      <section className="band cfp-tracks" aria-labelledby="cfp-tracks-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="sec-num" aria-hidden="true" data-parallax>02</span>
              <p className="eyebrow eyebrow--plain" data-reveal>Tracks and topics</p>
              <h2 id="cfp-tracks-title" className="statement" data-reveal>Four tracks, <strong>every topic.</strong></h2>
            </div>
            <p className="sec-intro" data-reveal>{cfp.indicative}</p>
          </div>
          <TrackJumpNav />
          <div id="tracks-list">
            {tracks.map(t => (
              <article key={t.id} id={`track-${t.id}`} className="cfp-track">
                <div className="cfp-track-head" data-reveal>
                  <TrackIcon kind={t.icon} />
                  <span className="track-num">Track {t.id}</span>
                  <h3>{t.name}</h3>
                  <p>{t.summary}</p>
                  <dl className="track-chairs">
                    <div><dt>Chair</dt><dd>{t.chair}</dd></div>
                    <div><dt>Co-Chair</dt><dd>{t.coChair}</dd></div>
                  </dl>
                  <Link className="text-link" href={`/tracks/${t.id}`}>Track page <Arrow /></Link>
                </div>
                <ol className="topic-list" data-stagger>
                  {t.topics.map((topic, i) => (<li key={topic}><span>{String(i + 1).padStart(2, '0')}</span>{topic}</li>))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* review process */}
      <section className="band cfp-review" aria-labelledby="review-title">
        <div className="wrap">
          <ReviewStack
            items={cfp.review}
            head={<>
              <span className="sec-num" aria-hidden="true" data-parallax>03</span>
              <p className="eyebrow eyebrow--plain" data-reveal>Review process</p>
              <h2 id="review-title" className="statement" data-reveal>How papers are <strong>reviewed.</strong></h2>
            </>}
          />
        </div>
      </section>

      {/* format, publication, presentation */}
      <section className="band cfp-format" aria-labelledby="format-title">
        <div className="wrap">
          <div className="format-grid">
            <div>
              <span className="sec-num" aria-hidden="true" data-parallax>04</span>
              <p className="eyebrow eyebrow--plain" data-reveal>Paper format and language</p>
              <h2 id="format-title" className="statement" data-reveal>Six pages, <strong>IEEE template.</strong></h2>
              <ul className="format-list" data-stagger>
                {cfp.format.map(x => <li key={x}><Check />{x}</li>)}
              </ul>
            </div>
            <aside className="format-aside" data-reveal>
              <div>
                <h3>Publication</h3>
                <p>{cfp.publication}</p>
              </div>
              <div>
                <h3>Presentation</h3>
                <p>{cfp.presentation}</p>
              </div>
              <Link className="btn btn--solid" href="/submission">Submission guidelines <Arrow /></Link>
            </aside>
          </div>
        </div>
      </section>

      {/* code of ethics */}
      <section className="band cfp-ethics" aria-labelledby="ethics-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="sec-num" aria-hidden="true" data-parallax>05</span>
              <p className="eyebrow eyebrow--plain" data-reveal>Code of ethics</p>
              <h2 id="ethics-title" className="statement" data-reveal>What we ask of <strong>every participant.</strong></h2>
            </div>
          </div>
          <ol className="ethics-list" data-stagger>
            {cfp.ethics.map((e, i) => (<li key={e}><span>{String(i + 1).padStart(2, '0')}</span>{e}</li>))}
          </ol>
        </div>
      </section>

      <Cta />
    </PageReveal>
  );
}
