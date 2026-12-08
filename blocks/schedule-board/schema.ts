import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'schedule-board',
  label: 'Programme board',
  description: 'The full programme with day tabs, a track filter and a live "happening now" marker. Everything comes from Programme and Tracks; edit those.',
  uses: ['programme', 'tracks'],
  reusable: false,
  props: f.group({}),
});
