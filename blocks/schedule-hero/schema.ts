import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'schedule-hero',
  label: 'Hero with venue panel',
  description: 'The Schedule page opening, with a venue panel (from Programme), the conference dates (from Conference details), directions and add-to-calendar.',
  uses: ['programme', 'conference'],
  reusable: false,
  props: f.group({
    eyebrow: eyebrow(), statement: statement(), intro: intro(),
    venueLabel: f.text({ label: 'Panel label', max: 30 }),
    format: f.text({ label: 'Format', help: 'e.g. In person', max: 30 }),
    directions: f.text({ label: 'Directions button', max: 30 }),
  }),
});
