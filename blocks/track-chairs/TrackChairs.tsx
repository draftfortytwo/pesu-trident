import Link from 'next/link';
import type { BlockComponentProps } from '@draft42/convergence-kit/react';
import type { z } from 'zod';
import type block from './schema';
import type { Globals } from '@/convergence.config';
import { Arrow, TrackIcon } from '@/components/Icons';
import RichText from '@/components/RichText';

export default function TrackChairs({ id, props, globals }: BlockComponentProps<z.infer<typeof block.props>, Partial<Globals>>) {
  const tracks = globals.tracks ?? [];
  return (
    <section className={`band com-band${props.background === 'ivory' ? ' com-band--alt' : ''}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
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
  );
}
