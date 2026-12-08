import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'review-stack',
  label: 'Card stack',
  description: 'Numbered cards that pile up as you scroll, beside a heading and a progress count. For a sequence of rules or points, four to six works best.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    items: f.list(f.group({ title: f.text({ label: 'Title', max: 50 }), text: f.longText({ label: 'Text', max: 300 }) }), { label: 'Cards', itemLabel: 'title', min: 2, max: 8 }),
  }),
});
