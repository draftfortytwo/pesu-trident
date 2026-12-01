import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'media-split',
  label: 'Text and image',
  description: 'Text on one side and a large image on the other, with optional label/value details (address, phone) and up to two buttons. For a campus, venue or feature.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top, e.g. "The campus"', max: 60 }),
    statement: f.richText({ label: 'Statement', help: 'Large line. Wrap key words in **bold**.' }),
    text: f.longText({ label: 'Paragraph', max: 500 }).optional(),
    details: f.list(f.group({
      label: f.text({ label: 'Label', help: 'e.g. "Address"', max: 30 }),
      value: f.text({ label: 'Value' }),
    }), { label: 'Details', itemLabel: 'label', max: 5 }).optional(),
    buttons: f.list(f.group({
      label: f.text({ label: 'Button text', max: 32 }),
      href: f.url({ label: 'Link' }),
    }), { label: 'Buttons', itemLabel: 'label', max: 2 }).optional(),
    image: f.image({ label: 'Image', aspect: '4:3', maxWidth: 1600, help: 'Landscape works best' }),
    imageSide: f.select(['right', 'left'], { label: 'Image side' }),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
  }),
});
