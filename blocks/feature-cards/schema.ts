import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'feature-cards',
  label: 'Feature cards',
  description: 'A band of two to four cards, each with a short code or label, a title, a paragraph and an optional link. For organisations, centres, programmes or highlights.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top of the band', max: 60 }).optional(),
    statement: f.richText({ label: 'Statement', help: 'Optional larger line under the heading. Wrap key words in **bold**.' }).optional(),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    cards: f.list(f.group({
      code: f.text({ label: 'Code', help: 'Short name, e.g. "C-ISFCR". Shown large when there is no logo', max: 16 }),
      logo: f.image({ label: 'Logo', help: 'Optional. Replaces the code at the top of the card', maxWidth: 480 }).optional(),
      photo: f.image({ label: 'Corner photo', help: 'Optional. Sits in the top-right corner and fades towards the middle of the card', maxWidth: 1400 }).optional(),
      title: f.text({ label: 'Title', help: 'Full name, e.g. "Center for Internet of Things"' }),
      text: f.longText({ label: 'Description', max: 320 }),
      link: f.url({ label: 'Link', help: 'Optional, e.g. the centre’s website', allowEmpty: true }).optional(),
      linkLabel: f.text({ label: 'Link text', help: 'e.g. "Visit the centre"', max: 40 }).optional(),
    }), { label: 'Cards', itemLabel: 'code', min: 1, max: 4 }),
  }),
});
