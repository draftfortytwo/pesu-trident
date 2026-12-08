import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'cfp-hero',
  label: 'Hero with "at a glance" panel',
  description: 'An inner-page opening: label, statement and paragraphs on the left; a panel of short facts and two buttons on the right, over the star lattice.',
  props: f.group({
    eyebrow: eyebrow(),
    statement: statement(),
    paragraphs: f.list(f.longText({ max: 600 }), { label: 'Paragraphs', min: 1 }),
    glanceTitle: f.text({ label: 'Panel heading', max: 40 }),
    facts: f.list(f.group({ label: f.text({ label: 'Label', max: 40 }), value: f.text({ label: 'Value', help: 'Keep dates in step with Key dates', max: 40 }) }), { label: 'Facts', itemLabel: 'label', max: 6 }),
    primary: button('Main button'),
    secondary: button('Second button'),
  }),
});
