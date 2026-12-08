import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'about-intro',
  label: 'About with facts',
  description: 'A statement and paragraphs beside each other, a button, and a row of big facts (number or word, with a line under it). For introducing the event or a topic.',
  props: f.group({
    eyebrow: eyebrow(),
    statement: statement(),
    paragraphs: f.list(f.longText({ max: 600 }), { label: 'Paragraphs', min: 1 }),
    button: button(),
    facts: f.list(f.group({ value: f.text({ label: 'Big value', help: 'Short: a number or a word, e.g. 4 or IEEE', max: 8 }), label: f.text({ label: 'Under it', max: 60 }) }), { label: 'Facts', itemLabel: 'value', max: 4 }),
  }),
});
