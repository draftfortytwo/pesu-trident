import Link from 'next/link';
import type block from './schema';
import type { Track } from '@/content/site';
import { need, type BlockProps } from '../_shared/ui';
import RichText from '@/components/RichText';
import TrackJumpNav from '@/components/TrackJumpNav';
import { Arrow, TrackIcon } from '@/components/Icons';

export default function TrackTopics({ id, props, globals }: BlockProps<typeof block>) {
  const tracks = need(globals, 'tracks') as Track[];
  return (
    <section className="band cfp-tracks" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow" data-reveal>{props.eyebrow}</p>
            <h2 id={`${id}-title`} className="statement" data-reveal><RichText text={props.statement} /></h2>
          </div>
          <p className="sec-intro" data-reveal>{props.intro}</p>
        </div>
        <TrackJumpNav tracks={tracks} />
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
                <Link className="btn btn--solid btn--sm" href={`/tracks/${t.id}`}>{props.buttonLabel} <Arrow /></Link>
              </div>
              <ol className="topic-list" data-stagger>
                {t.topics.map((topic, i) => (<li key={topic}><span>{String(i + 1).padStart(2, '0')}</span>{topic}</li>))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
