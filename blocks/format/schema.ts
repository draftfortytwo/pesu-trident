import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'format',
  label: 'Checklist with side notes',
  description: 'A heading and a ticked list on the left; short titled notes and a button in a panel on the right.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    points: f.list(f.longText({ max: 300 }), { label: 'Ticked points', min: 1 }),
    notes: f.list(f.group({ title: f.text({ label: 'Title', max: 40 }), text: f.longText({ label: 'Text', max: 400 }) }), { label: 'Side notes', itemLabel: 'title', max: 4 }),
    button: button(),
  }),
});
