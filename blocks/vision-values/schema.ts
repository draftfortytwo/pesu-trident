import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'vision-values',
  label: 'Vision and values',
  description: 'A vision or mission statement shown as a large quote, beside a short list of values. Each value is shown with its first letter set large.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top of the band, e.g. "Vision and values"', max: 60 }),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    quote: f.longText({ label: 'Vision statement', max: 280 }),
    visionText: f.longText({ label: 'Vision paragraph', help: 'Optional longer explanation under the quote', max: 500 }).optional(),
    portrait: f.group({
      image: f.image({ label: 'Photo', aspect: '3:2', maxWidth: 900 }),
      name: f.text({ label: 'Name', help: 'e.g. "Late Dr. M. R. Doreswamy"' }),
      caption: f.text({ label: 'Caption', help: 'Role or relation, e.g. "Founder Chairman, People’s Education Society (PES Group)"' }).optional(),
    }, { label: 'Portrait', help: 'Optional photo shown beside the vision, with a name and caption' }).optional(),
    valuesTitle: f.text({ label: 'Values title', help: 'e.g. "Our values"', max: 60 }).optional(),
    values: f.list(f.group({
      word: f.text({ label: 'Value', help: 'One word works best, e.g. "Perseverance"', max: 24 }),
      text: f.longText({ label: 'Description', max: 160 }).optional(),
    }), { label: 'Values', itemLabel: 'word', min: 1, max: 6 }),
    note: f.richText({ label: 'Note under the values', help: 'Optional short line, e.g. what the initials spell' }).optional(),
  }),
});
