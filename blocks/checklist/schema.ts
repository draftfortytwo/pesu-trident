import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'checklist',
  label: 'Interactive checklist',
  description: 'A list visitors can tick off, with a progress ring; their ticks are remembered in their browser.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(), intro: intro(),
    items: f.list(f.group({
      id: f.text({ label: 'Short id', help: 'A few lowercase letters, unique in the list. Remembers ticks; don’t change it for an existing item.', max: 20 }),
      text: f.text({ label: 'Item' }),
    }), { label: 'Items', itemLabel: 'text', min: 1 }),
    note: f.text({ label: 'Warning note', help: 'Small note in the bottom-left corner of the checklist box', max: 160 }).optional(),
  }),
});
