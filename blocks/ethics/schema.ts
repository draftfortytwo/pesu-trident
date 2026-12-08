import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'ethics',
  label: 'Numbered list with a note',
  description: 'A heading, a two-column numbered list, and an optional titled note underneath (e.g. a required acknowledgement).',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    items: f.list(f.longText({ max: 300 }), { label: 'Points', min: 1 }),
    noteTitle: f.text({ label: 'Note heading', max: 60 }).optional(),
    note: f.longText({ label: 'Note', max: 800 }).optional(),
  }),
});
