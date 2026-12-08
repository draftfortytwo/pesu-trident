import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

export default defineBlock({
  type: 'author-dates',
  label: 'Dates strip',
  description: 'A strip of chosen key dates, each with an add-to-calendar button. Pick dates by their date; the date as shown, the description and the highlight come from Key dates.',
  uses: ['key-dates'],
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    intro: f.richText({ label: 'Intro', help: 'Can include a link, e.g. [See all important dates](/#dates-title)' }),
    dates: f.list(f.group({
      date: f.date({ label: 'Date', help: 'Must match a date in Key dates' }),
      title: f.text({ label: 'Name here', help: 'Can be shorter than the name in Key dates', max: 50 }),
    }), { label: 'Dates', itemLabel: 'title', min: 1, max: 6 }),
  }),
});
