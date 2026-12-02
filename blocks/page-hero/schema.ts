import { defineBlock, f } from '@draft42/convergence-kit';

export default defineBlock({
  type: 'page-hero',
  label: 'Page hero',
  description: 'The opening strip of an inner page: a small label, a large statement and an intro paragraph. Use once, at the top.',
  props: f.group({
    eyebrow: f.text({ label: 'Label', help: 'Short, above the statement, e.g. "Committee"', max: 40 }),
    statement: f.richText({ label: 'Statement', help: 'Large headline. Wrap the key words in **bold** to emphasise them.' }),
    pattern: f.toggle({ label: 'Star pattern', help: 'Show the animated PES-star lattice behind the hero' }).optional(),
    intro: f.longText({ label: 'Intro', help: 'One or two short paragraphs. Leave a blank line between paragraphs.', max: 800 }).optional(),
    linkLabel: f.text({ label: 'Button label', help: 'Optional button under the intro, e.g. "Know more about PES"', max: 40 }).optional(),
    link: f.url({ label: 'Button link', help: 'Where the button goes; outside links open in a new tab' }).optional(),
  }),
});
