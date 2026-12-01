import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'numbered-list',
  label: 'Numbered points',
  description: 'A band of two to six numbered points, each a short paragraph with an optional title. For a mission, aims, principles or steps.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top of the band, e.g. "Mission"', max: 60 }),
    statement: f.richText({ label: 'Statement', help: 'Optional larger line under the heading. Wrap key words in **bold**.' }).optional(),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    items: f.list(f.group({
      title: f.text({ label: 'Title', max: 60 }).optional(),
      text: f.longText({ label: 'Text', max: 320 }),
    }), { label: 'Points', itemLabel: 'title', min: 2, max: 6 }),
  }),
});
