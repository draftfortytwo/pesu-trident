import { defineBlock, f } from '@draft42/convergence-kit';
import { button } from '../_shared/fields';

export default defineBlock({
  type: 'home-hero',
  label: 'Home hero',
  description: 'The opening of the home page: event logo, full name, hosts, dates and venue, two buttons and the key-dates line. Name, dates and venue come from Conference details; the date line from Key dates.',
  uses: ['conference', 'key-dates'],
  reusable: false,
  props: f.group({
    primary: button('Main button'),
    secondary: button('Second button'),
    datesTitle: f.text({ label: 'Date line heading', max: 40 }),
  }),
});
