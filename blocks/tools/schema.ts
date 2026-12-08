import { defineBlock, f } from '@draft42/convergence-kit';
import { eyebrow, statement } from '../_shared/fields';

const card = <E extends Record<string, ReturnType<typeof f.text>>>(extra: E = {} as E) => ({
  when: f.text({ label: 'When', max: 40 }),
  title: f.text({ label: 'Title', max: 50 }),
  text: f.longText({ label: 'Text', max: 240 }),
  button: f.text({ label: 'Button text', max: 30 }),
  ...extra,
});

export default defineBlock({
  type: 'tools',
  label: 'Author tools',
  description: 'Four cards for the IEEE template, Microsoft CMT, IEEE PDF eXpress (with the conference ID) and the IEEE copyright form. The links and the ID come from Links; until a link is set its card shows the waiting text.',
  uses: ['links'],
  reusable: false,
  props: f.group({
    eyebrow: eyebrow(), statement: statement(),
    templates: f.group(card(), { label: 'IEEE template card' }),
    cmt: f.group(card({ pending: f.text({ label: 'Text while the link isn’t set', max: 40 }) }), { label: 'Microsoft CMT card' }),
    pdfExpress: f.group(card({ idLabel: f.text({ label: 'ID label', max: 30 }), idPending: f.text({ label: 'Text while the ID isn’t set', max: 30 }) }), { label: 'PDF eXpress card' }),
    copyright: f.group(card({ pending: f.text({ label: 'Text while the link isn’t set', max: 40 }) }), { label: 'Copyright form card' }),
  }),
});
