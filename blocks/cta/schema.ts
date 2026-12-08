import { defineBlock, f } from '@draft42/convergence-kit';
import { button } from '../_shared/fields';

export default defineBlock({
  type: 'cta',
  label: 'Submit call-to-action',
  description: 'The orange "submit your paper" panel with the deadline countdown. The deadline and opening date come from Conference details; the wording and buttons can be changed (left out, they use the standard wording). Usually the last block on a page.',
  uses: ['conference'],
  props: f.group({
    eyebrow: f.text({ label: 'Label', max: 40 }).optional(),
    title: f.text({ label: 'Heading before the deadline', help: 'The deadline follows in bold, e.g. "Submit your paper by" 15 February 2027', max: 60 }).optional(),
    text: f.longText({ label: 'Text', help: '"Submissions open on <date>." follows it', max: 200 }).optional(),
    primary: button('Main button').optional(),
    secondary: button('Second button').optional(),
  }),
});
