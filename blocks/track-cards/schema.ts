import { defineBlock, f } from '@draft42/convergence-kit';
import { button, eyebrow, intro, statement } from '../_shared/fields';

export default defineBlock({
  type: 'track-cards',
  label: 'Track cards',
  description: 'The four tracks as cards (icon, name, chairs) linking to each track page, with a heading and a button. Track names and chairs come from Tracks.',
  uses: ['tracks'],
  props: f.group({ eyebrow: eyebrow(), statement: statement(), intro: intro(), button: button() }),
});
