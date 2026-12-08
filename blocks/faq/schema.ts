import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'faq',
  label: 'Questions and answers',
  description: 'A heading beside a list of questions that open to show their answers.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    items: f.list(f.group({ q: f.text({ label: 'Question' }), a: f.longText({ label: 'Answer', max: 800 }) }), { label: 'Questions', itemLabel: 'q', min: 1 }),
  }),
});
