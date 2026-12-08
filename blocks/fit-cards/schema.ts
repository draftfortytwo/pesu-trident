import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'fit-cards',
  label: 'Yes / no cards',
  description: 'A heading, then two cards side by side: a list with ticks (what is welcome) and a list with crosses (what is declined).',
  props: f.group({
    eyebrow: eyebrow(), statement: statement(), intro: intro(),
    yesTitle: f.text({ label: 'Ticks card heading', max: 60 }),
    yes: f.list(f.text(), { label: 'Ticks', min: 1 }),
    noTitle: f.text({ label: 'Crosses card heading', max: 60 }),
    no: f.list(f.text(), { label: 'Crosses', min: 1 }),
  }),
});
