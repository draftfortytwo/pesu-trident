import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'values',
  label: 'Values',
  description: 'A band of two to four values shown as their initials, set large and bold, with each word below. The highlight moves from one to the next every 5 seconds, e.g. P E S for Perseverance, Excellence, Service.',
  props: f.group({
    heading: f.text({ label: 'Label', help: 'Small label at the top of the band, e.g. "Values"', max: 60 }),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    backgroundImage: f.image({ label: 'Background illustration', help: 'Optional. Shown faintly on the right, behind the values. A light drawing on a plain light background works best', maxWidth: 2400 }).optional(),
    compass: f.toggle({ label: 'Rotating compass', help: 'A very faint PES compass behind the values that turns gently with scroll' }).optional(),
    values: f.list(f.group({
      word: f.text({ label: 'Value', help: 'One word works best, e.g. "Perseverance"', max: 24 }),
      text: f.longText({ label: 'Description', max: 160 }).optional(),
    }), { label: 'Values', itemLabel: 'word', min: 2, max: 4 }),
  }),
});
