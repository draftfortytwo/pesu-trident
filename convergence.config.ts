/**
 * What the convergence editor may change on this site: the blocks (section
 * designs) pages are built from, and the site-wide globals. Run
 * `npm run content:schema` after changing anything here.
 */
import { defineGlobal, defineSite, f, type GlobalsOf } from '@draft42/convergence-kit';
import pageHero from './blocks/page-hero/schema';
import peopleGrid from './blocks/people-grid/schema';
import trackChairs from './blocks/track-chairs/schema';
import cta from './blocks/cta/schema';
import statStrip from './blocks/stat-strip/schema';
import visionValues from './blocks/vision-values/schema';
import featureCards from './blocks/feature-cards/schema';
import mediaSplit from './blocks/media-split/schema';
import numberedList from './blocks/numbered-list/schema';
import values from './blocks/values/schema';

const globals = {
  tracks: defineGlobal({
    label: 'Tracks',
    description: 'The four research tracks. Used on the home page, the Call for Papers, the track pages, the schedule filter and the committee.',
    schema: f.list(f.group({
      id: f.text({ label: 'Number', help: 'Two digits, also the page address: 01 is /tracks/01. Don’t change once published.', max: 2 }),
      name: f.text({ label: 'Name' }),
      icon: f.select(['shield', 'grid', 'chip', 'globe'], { label: 'Icon' }),
      chair: f.text({ label: 'Chair' }),
      coChair: f.text({ label: 'Co-Chair' }),
      summary: f.longText({ label: 'Summary', max: 240 }),
      topics: f.list(f.text(), { label: 'Topics', min: 1 }),
    }), { label: 'Tracks', itemLabel: 'name', min: 1 }),
  }),
};

const site = defineSite({
  name: 'pesu-trident',
  blocks: [pageHero, peopleGrid, trackChairs, statStrip, visionValues, values, numberedList, featureCards, mediaSplit, cta],
  globals,
  uploadsDir: 'public/img/uploads',
  fixedPages: ['committee', 'about-pes'],
  // pages with their own routes in app/(site): the editor can't create pages at these addresses
  reservedSlugs: ['call-for-papers', 'schedule', 'submission', 'tracks'],
});

export type Globals = GlobalsOf<typeof globals>;
export default site;
