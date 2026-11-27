import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { comingSoon } from '@/content/site';
import { Arrow } from '@/components/Icons';
import PageReveal from '@/components/PageReveal';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(comingSoon).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = comingSoon[slug];
  return page ? { title: page.title } : {};
}

/** Placeholder for pages that are planned but not built yet. */
export default async function ComingSoonPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = comingSoon[slug];
  if (!page) notFound();

  return (
    <PageReveal>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{page.title}</span></nav>
          <p className="eyebrow" data-reveal>Coming soon</p>
          <h1 className="statement" data-reveal>{page.title}</h1>
          <p className="sec-intro" data-reveal>{page.intro}</p>
        </div>
      </section>
      <section className="band" style={{ background: 'var(--ivory)' }}>
        <div className="wrap">
          <div className="soon-panel" data-reveal>
            <div>
              <h2>This page is being prepared</h2>
              <p>In the meantime, the call for papers and the important dates are on the home page.</p>
            </div>
            <Link className="btn btn--solid" href="/">Back to home <Arrow /></Link>
          </div>
        </div>
      </section>
    </PageReveal>
  );
}
