import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'vision-values',
  label: 'Vision',
  description: 'A vision statement shown as a large quote, with an optional paragraph and portrait. (Older pages may also list values here; for values use the Values block.) Each value is shown as its initial, set large and bold, with the word below; the highlight moves from one to the next every few seconds.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top of the band, e.g. "Vision and values"', max: 60 }),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    quote: f.longText({ label: 'Vision statement', help: 'Optional short statement shown as a large quote', max: 280 }).optional(),
    visionText: f.longText({ label: 'Vision paragraph', help: 'Optional longer explanation under the quote', max: 500 }).optional(),
    portrait: f.group({
      image: f.image({ label: 'Photo', aspect: '3:2', maxWidth: 900 }),
      name: f.text({ label: 'Name', help: 'e.g. "Late Dr. M. R. Doreswamy"' }),
      caption: f.text({ label: 'Caption', help: 'Role or relation, e.g. "Founder Chairman, People’s Education Society (PES Group)"' }).optional(),
    }, { label: 'Portrait', help: 'Optional photo shown beside the vision, with a name and caption' }).optional(),
    valuesTitle: f.text({ label: 'Values label', help: 'Small label above the values, e.g. "Values"', max: 60 }).optional(),
    values: f.list(f.group({
      word: f.text({ label: 'Value', help: 'One word works best, e.g. "Perseverance"', max: 24 }),
      text: f.longText({ label: 'Description', max: 160 }).optional(),
    }), { label: 'Values', itemLabel: 'word', min: 1, max: 6 }).optional(),
    note: f.richText({ label: 'Note under the values', help: 'Optional short line, e.g. what the initials spell' }).optional(),
  }),
});
