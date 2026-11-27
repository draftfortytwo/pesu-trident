import Link from 'next/link';
import { Arrow } from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '60vh' }}>
      <div className="wrap">
        <p className="eyebrow">Page not found</p>
        <h1 className="statement">This page <strong>doesn&apos;t exist.</strong></h1>
        <p className="sec-intro">It may have moved, or the link may be mistyped.</p>
        <div style={{ marginTop: 32 }}><Link className="btn btn--solid" href="/">Back to home <Arrow /></Link></div>
      </div>
    </section>
  );
}
