import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'speakers',
  label: 'Keynote speakers',
  description: 'The keynote slots as portraits (or "To be announced"), with a heading and a button. The speakers come from Keynote speakers.',
  uses: ['speakers'],
  props: f.group({ eyebrow: eyebrow(), statement: statement(), intro: intro(), button: button() }),
});
