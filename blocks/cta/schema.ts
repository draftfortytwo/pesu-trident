import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'cta',
  label: 'Submit call-to-action',
  description: 'The orange "submit your paper" panel with the deadline countdown. Its text follows the conference dates, so it has nothing to edit. Usually the last block on a page.',
  props: f.group({}),
});
