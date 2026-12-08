import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'stage-walk',
  label: 'Stage walkthrough',
  description: 'Stages read one at a time, with a pinned list of stages that lights up the current one. Each stage has a title, when it happens and ticked points.',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    stages: f.list(f.group({
      title: f.text({ label: 'Title', max: 50 }),
      when: f.text({ label: 'When', help: 'e.g. Before 15 February 2027', max: 50 }),
      points: f.list(f.longText({ max: 300 }), { label: 'Points', min: 1 }),
    }), { label: 'Stages', itemLabel: 'title', min: 2, max: 6 }),
  }),
});
