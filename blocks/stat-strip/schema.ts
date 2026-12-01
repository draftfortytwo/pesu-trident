import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'stat-strip',
  label: 'Stat strip',
  description: 'A row of two to four big figures with short labels, e.g. "1973 / Founded" or "25,000+ / Students". For key facts at a glance.',
  props: f.group({
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    items: f.list(f.group({
      value: f.text({ label: 'Figure', help: 'Short: a number or a word, e.g. "25,000+"', max: 12 }),
      label: f.text({ label: 'Label', help: 'What the figure means, e.g. "Students"', max: 60 }),
    }), { label: 'Figures', itemLabel: 'value', min: 2, max: 4 }),
  }),
});
