import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'submission-hero',
  label: 'Hero with submission countdown',
  description: 'An inner-page opening with a live countdown panel to the submission deadline (dates from Conference details, CMT link from Links) and two buttons.',
  uses: ['conference', 'links'],
  reusable: false,
  props: f.group({ eyebrow: eyebrow(), statement: statement(), intro: intro(), primary: button('Main button'), secondary: button('Second button') }),
});
