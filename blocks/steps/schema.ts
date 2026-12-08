import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'steps',
  label: 'Numbered steps',
  description: 'A heading, then numbered steps joined by a line that fills as you scroll, and two buttons. For a process in three to five steps.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(), intro: intro(),
    steps: f.list(f.group({
      title: f.text({ label: 'Title', max: 40 }),
      text: f.longText({ label: 'Text', help: 'Wrap a date or key phrase in **double asterisks** to make it bold', max: 300 }),
    }), { label: 'Steps', itemLabel: 'title', min: 2, max: 5 }),
    primary: button('Main button'),
    secondary: button('Second button'),
  }),
});
