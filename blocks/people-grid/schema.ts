import { defineBlock, f } from '@draft42/convergence-kit';

export const person = f.group({
  name: f.text({ label: 'Name', help: 'With title, e.g. "Dr. Sapna VM"' }),
  label: f.text({ label: 'Card label', help: 'Small line above the name, e.g. "Chief Patron"' }).optional(),
  role: f.text({ label: 'Role', help: 'e.g. "Vice Chancellor"' }).optional(),
  org: f.text({ label: 'Organisation' }),
  tag: f.text({ label: 'Tag', help: 'Short badge after the organisation, e.g. "IEEE" or "USA"', max: 12 }).optional(),
  photo: f.image({ label: 'Photo', aspect: '1:1', maxWidth: 480, help: 'Square headshot. Without one, the card shows their initials.' }).optional(),
}, { label: 'Person' });

export default defineBlock({
  type: 'people-grid',
  label: 'People grid',
  description: 'A band of person cards (photo or initials, name, role, organisation), optionally split into sub-groups with their own headings. For committees, speakers, contacts.',
  props: f.group({
    heading: f.text({ label: 'Heading', help: 'Small label at the top of the band, e.g. "Advisors"', max: 60 }).optional(),
    background: f.select(['white', 'ivory'], { label: 'Background', help: 'Alternate white and ivory between neighbouring bands' }),
    groups: f.list(f.group({
      title: f.text({ label: 'Sub-heading', help: 'Leave out for the first group if the band heading says enough' }).optional(),
      people: f.list(person, { label: 'People', itemLabel: 'name', min: 1 }),
    }), { label: 'Groups', itemLabel: 'title', min: 1 }),
  }),
});
