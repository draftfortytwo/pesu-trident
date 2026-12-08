import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'track-topics',
  label: 'Tracks with their topics',
  description: 'Every track in full (summary, chairs and numbered topics) with pinned pills to jump between them. All of it comes from Tracks; only the heading is set here.',
  uses: ['tracks'],
  props: f.group({ eyebrow: eyebrow(), statement: statement(), intro: intro(), buttonLabel: f.text({ label: 'Track page button', max: 30 }) }),
});
