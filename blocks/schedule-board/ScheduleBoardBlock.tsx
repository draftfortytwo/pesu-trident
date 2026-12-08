import type block from './schema';
import type { Programme, Track } from '@/content/site';
import { need, type BlockProps } from '../_shared/ui';
import ScheduleBoard from '@/components/schedule/ScheduleBoard';

export default function ScheduleBoardBlock({ id, globals }: BlockProps<typeof block>) {
  return (
    <section className="band sched-band" id={id} aria-label="Programme">
      <ScheduleBoard schedule={need(globals, 'programme') as Programme} tracks={need(globals, 'tracks') as Track[]} />
    </section>
  );
}
