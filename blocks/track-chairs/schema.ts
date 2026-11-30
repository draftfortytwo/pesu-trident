import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'track-chairs',
  label: 'Track chairs',
  description: 'Each track with its chair and co-chair, linking to the track page. Names come from the Tracks content, so edit them there.',
  uses: ['tracks'],
  props: f.group({
    eyebrow: f.text({ label: 'Label', max: 40 }),
    statement: f.richText({ label: 'Statement' }),
    background: f.select(['white', 'ivory'], { label: 'Background' }),
  }),
});
