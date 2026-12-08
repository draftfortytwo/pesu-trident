import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'timeline',
  label: 'Key dates timeline',
  description: 'All the key dates on a winding line that draws as you scroll, marking the next one and the ones done. The dates come from Key dates. The timeline is laid out for six dates.',
  uses: ['key-dates'],
  props: f.group({ eyebrow: eyebrow(), statement: statement(), intro: intro() }),
});
