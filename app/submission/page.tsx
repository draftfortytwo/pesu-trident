import type { Metadata } from 'next';
import Link from 'next/link';
import { conference, links, milestones, submission } from '@/content/site';
import { Arrow } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';
import SubmitStatus from '@/components/submission/SubmitStatus';
import SubmitChecklist from '@/components/submission/SubmitChecklist';
import CopyId from '@/components/submission/CopyId';
import AddToCalendar from '@/components/submission/AddToCalendar';
import Cta from '@/components/sections/Cta';

export const metadata: Metadata = {
  title: 'Submission',
  description: `How to submit a paper to ${conference.short} ${conference.year}: a pre-submission checklist, Microsoft CMT, review, IEEE PDF eXpress, the copyright form and presentation.`,
};

function Check() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// the dates that matter to authors, taken from the shared milestones
const authorDates = milestones.filter(m => ['2026-12-01', conference.paperDeadline, '2027-04-15', '2027-06-05'].includes(m.date));
const shortTitle: Record<string, string> = {
  'Paper submission deadline': 'Paper deadline',
  'Camera-ready and copyright': 'Camera-ready and copyright form',
};

export default function Submission() {
  return (
    <PageReveal>
      {/* intro */}
      <section className="page-hero sub-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Submission</span></nav>
          <div className="cfp-hero-grid">
            <div>
              <p className="eyebrow" data-reveal>Submission</p>
              <h1 className="statement" data-reveal>Submit your paper, <strong>step by step.</strong></h1>
              <p className="sec-intro" data-reveal>{submission.intro}</p>
              <div className="cfp-actions" data-reveal>
                <a className="btn btn--ghost" href="#checklist-title">Start with the checklist</a>
                <Link className="btn btn--ghost" href="/call-for-papers">Call for papers</Link>
              </div>
            </div>
            <SubmitStatus />
          </div>
        </div>
      </section>

      {/* checklist */}
      <section className="band sub-check" aria-labelledby="checklist-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Before you submit</p>
              <h2 id="checklist-title" className="statement" data-reveal>Check your paper <strong>before you send it.</strong></h2>
            </div>
            <p className="sec-intro" data-reveal>Papers that break the format, page-limit or anonymity rules are rejected without review. Tick each item as you go; your ticks stay in this browser.</p>
          </div>
          <div data-reveal><SubmitChecklist /></div>
        </div>
      </section>

      {/* the four stages */}
      <section className="band sub-stages" aria-labelledby="stages-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Step by step</p>
              <h2 id="stages-title" className="statement" data-reveal>Four stages, <strong>one paper.</strong></h2>
            </div>
          </div>
          <ol className="stage-list">
            {submission.stages.map((s, i) => (
              <li key={s.title} className="stage" data-reveal>
                <div className="stage-head">
                  <span className="stage-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p className="stage-when">{s.when}</p>
                </div>
                <ul className="format-list stage-points">
                  {s.points.map(pt => <li key={pt}><Check />{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* tools */}
      <section className="band sub-tools" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Templates and tools</p>
              <h2 id="tools-title" className="statement" data-reveal>What you&apos;ll <strong>need.</strong></h2>
            </div>
          </div>
          <div className="tool-grid" data-stagger>
            <article className="tool-card">
              <p className="tool-when">Before you submit</p>
              <h3>IEEE conference template</h3>
              <p>LaTeX is preferred. The current IEEE Word template is also accepted.</p>
              <a className="tool-link" href={links.ieeeTemplates} target="_blank" rel="noopener noreferrer">Get the templates <Arrow /></a>
            </article>
            <article className="tool-card">
              <p className="tool-when">1 December to 15 February</p>
              <h3>Microsoft CMT</h3>
              <p>Where papers are submitted and reviewed. List every author here, in the final order.</p>
              {links.cmt
                ? <a className="tool-link" href={links.cmt} target="_blank" rel="noopener noreferrer">Open the CMT portal <Arrow /></a>
                : <span className="tool-pending">Link coming soon</span>}
            </article>
            <article className="tool-card">
              <p className="tool-when">Camera-ready</p>
              <h3>IEEE PDF eXpress</h3>
              <p>Checks that the final PDF meets IEEE Xplore requirements. Sign in with the conference ID.</p>
              <div className="tool-id">
                <span>Conference ID</span>
                {links.pdfExpressId ? <CopyId value={links.pdfExpressId} /> : <b>To be announced</b>}
              </div>
              <a className="tool-link" href={links.pdfExpress} target="_blank" rel="noopener noreferrer">Open PDF eXpress <Arrow /></a>
            </article>
            <article className="tool-card">
              <p className="tool-when">After acceptance</p>
              <h3>IEEE copyright form</h3>
              <p>The IEEE electronic copyright form, completed by the authors of each accepted paper.</p>
              {links.copyrightForm
                ? <a className="tool-link" href={links.copyrightForm} target="_blank" rel="noopener noreferrer">Open the form <Arrow /></a>
                : <span className="tool-pending">Available after acceptance</span>}
            </article>
          </div>
        </div>
      </section>

      {/* dates for authors */}
      <section className="band sub-dates" aria-labelledby="sub-dates-title">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow" data-reveal>Dates for authors</p>
              <h2 id="sub-dates-title" className="statement" data-reveal>Four dates <strong>to keep.</strong></h2>
            </div>
            <p className="sec-intro" data-reveal>The conference itself runs {conference.dates}. <Link href="/#dates-title">See all important dates</Link>.</p>
          </div>
          <ol className="date-strip" data-stagger>
            {authorDates.map(m => (
              <li key={m.date} className={m.key ? 'is-key' : undefined}>
                <time dateTime={m.date}>{m.label}</time>
                <span>{shortTitle[m.title] ?? m.title}</span>
                <AddToCalendar date={m.date} title={shortTitle[m.title] ?? m.title} details={m.text} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* common questions */}
      <section className="band sub-faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow" data-reveal>Common questions</p>
            <h2 id="faq-title" className="statement" data-reveal>Good to <strong>know.</strong></h2>
          </div>
          <div className="faq-list" data-stagger>
            {submission.faq.map(f => (
              <details key={f.q} className="faq">
                <summary>{f.q}<span className="faq-icon" aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </PageReveal>
  );
}
