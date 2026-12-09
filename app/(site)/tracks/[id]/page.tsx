import type { Metadata } from 'next';
import { pageMeta, SITE_NAME } from '@/lib/seo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tracks } from '@/content/site';
import { Arrow, TrackIcon } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';

type Params = { id: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return tracks.map(t => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const t = tracks.find(x => x.id === id);
  if (!t) return {};
  return pageMeta({
    title: `Track ${t.id}: ${t.name}`,
    description: `Call for papers, ${SITE_NAME} Track ${t.id}: ${t.summary}`,
    path: `/tracks/${t.id}`,
  });
}

export default async function TrackPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const t = tracks.find(x => x.id === id);
  if (!t) notFound();

  return (
    <PageReveal>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Track {t.id}</p>
          <h1 className="statement" data-reveal><strong>{t.name}</strong></h1>
        </div>
      </section>
      <section className="band" style={{ background: 'var(--ivory)' }}>
        <div className="wrap">
          <div className="track-page-grid">
            <div>
              <h2 className="statement" style={{ fontSize: 'clamp(26px,2.6vw,36px)', marginBottom: 24 }} data-reveal>Topics</h2>
              <ol className="topic-list" data-stagger>
                {t.topics.map((topic, i) => (<li key={topic}><span>{String(i + 1).padStart(2, '0')}</span>{topic}</li>))}
              </ol>
              <p className="sec-intro" style={{ marginTop: 24 }} data-reveal>The topics are indicative: work aligned with the track&apos;s broader theme is welcome.</p>
            </div>
            <aside className="track-aside" data-reveal>
              <TrackIcon kind={t.icon} />
              <dl className="track-chairs">
                <div><dt>Chair</dt><dd>{t.chair}</dd></div>
                <div><dt>Co-Chair</dt><dd>{t.coChair}</dd></div>
              </dl>
              <Link className="btn btn--solid" href="/submission">How to submit <Arrow /></Link>
            </aside>
          </div>
          <nav className="track-nav" aria-label="All tracks">
            {tracks.map(x => (
              <Link key={x.id} href={`/tracks/${x.id}`} aria-current={x.id === t.id ? 'page' : undefined}>Track {x.id} · {x.name}</Link>
            ))}
          </nav>
        </div>
      </section>
    </PageReveal>
  );
}
