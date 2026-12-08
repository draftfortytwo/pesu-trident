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
import homeHero from './blocks/home-hero/schema';
import aboutIntro from './blocks/about-intro/schema';
import trackCards from './blocks/track-cards/schema';
import timeline from './blocks/timeline/schema';
import steps from './blocks/steps/schema';
import speakersBlock from './blocks/speakers/schema';
import cfpHero from './blocks/cfp-hero/schema';
import fitCards from './blocks/fit-cards/schema';
import trackTopics from './blocks/track-topics/schema';
import reviewStack from './blocks/review-stack/schema';
import format from './blocks/format/schema';
import ethics from './blocks/ethics/schema';
import submissionHero from './blocks/submission-hero/schema';
import checklist from './blocks/checklist/schema';
import stageWalk from './blocks/stage-walk/schema';
import tools from './blocks/tools/schema';
import authorDates from './blocks/author-dates/schema';
import faq from './blocks/faq/schema';
import scheduleHero from './blocks/schedule-hero/schema';
import scheduleBoard from './blocks/schedule-board/schema';

const conference = defineGlobal({
  label: 'Conference details',
  description: 'Name, dates and venue shown across the site: the hero, the footer, page titles, the submit panel and the submission countdown.',
  schema: f.group({
    short: f.text({ label: 'Short name', help: 'e.g. PESU TRIDENT', max: 40 }),
    year: f.text({ label: 'Year', max: 4 }),
    fullName: f.longText({ label: 'Full name', max: 200 }),
    acronymWords: f.list(f.text(), { label: 'Full name, word by word', help: 'The hero lights the first letter of each word except "and", spelling TRIDENT. Keep in step with the full name.', min: 1 }),
    dates: f.text({ label: 'Dates as shown', help: 'e.g. 5-7 July 2027', max: 40 }),
    venue: f.text({ label: 'Venue line', help: 'e.g. In person, Bengaluru', max: 60 }),
    submissionsOpen: f.date({ label: 'Submissions open', help: 'Drives the submission countdown' }),
    submissionsOpenLabel: f.text({ label: 'Submissions open, as shown', help: 'e.g. 1 December 2026', max: 30 }),
    paperDeadline: f.date({ label: 'Paper deadline', help: 'Drives the countdowns' }),
    paperDeadlineLabel: f.text({ label: 'Paper deadline, as shown', help: 'e.g. 15 February 2027', max: 30 }),
  }),
});

const keyDates = defineGlobal({
  label: 'Key dates',
  description: 'The important dates: the home timeline, the hero date line and the dates for authors. Keep the conference details in step when a deadline moves.',
  schema: f.list(f.group({
    date: f.date({ label: 'Date', help: 'The first day, for countdowns and calendars' }),
    label: f.text({ label: 'Date as shown', help: 'e.g. 15 February 2027, or 5-7 July 2027', max: 30 }),
    title: f.text({ label: 'Title', max: 60 }),
    text: f.longText({ label: 'Description', max: 240 }),
    key: f.toggle({ label: 'Highlight', help: 'Shown in orange on the timeline' }).optional(),
    hero: f.text({ label: 'Name in the home hero', help: 'Leave out to keep this date off the hero date line', max: 30 }).optional(),
    short: f.text({ label: 'Short date for the hero', help: 'e.g. 15 Feb 2027', max: 20 }).optional(),
  }), { label: 'Dates', itemLabel: 'title', min: 1 }),
});

const links = defineGlobal({
  label: 'Links',
  description: 'Links used on several pages: Microsoft CMT, IEEE tools and social media. Empty links show "coming soon" instead of a button.',
  schema: f.group({
    ieeeTemplates: f.url({ label: 'IEEE templates' }),
    cmt: f.url({ label: 'Microsoft CMT submission link', allowEmpty: true, help: 'Empty until ISFCR shares it; the buttons say it’s coming soon' }),
    pdfExpress: f.url({ label: 'IEEE PDF eXpress' }),
    pdfExpressId: f.text({ label: 'PDF eXpress conference ID', help: 'e.g. 12345X; leave out to show "To be announced"', max: 20 }).optional(),
    copyrightForm: f.url({ label: 'IEEE copyright form', allowEmpty: true }),
    instagram: f.url({ label: 'Instagram' }),
    linkedin: f.url({ label: 'LinkedIn' }),
  }),
});

const contact = defineGlobal({
  label: 'Contact details',
  description: 'Shown in the footer.',
  schema: f.group({
    email: f.email({ label: 'Conference email' }).optional(),
    chairEmail: f.email({ label: 'Conference chair email' }).optional(),
    phone: f.text({ label: 'Phone', max: 30 }).optional(),
  }),
});

const menu = defineGlobal({
  label: 'Menu',
  description: 'The links in the site’s menu, in order. A link to a page that isn’t built yet shows a coming-soon page.',
  schema: f.list(f.group({ label: f.text({ label: 'Text', max: 30 }), href: f.url({ label: 'Link' }) }), { label: 'Menu items', itemLabel: 'label', min: 1 }),
});

const speakers = defineGlobal({
  label: 'Keynote speakers',
  description: 'The keynote slots on the home page. Leave a name out to show "To be announced".',
  schema: f.list(f.group({
    name: f.text({ label: 'Name' }).optional(),
    role: f.text({ label: 'Role and organisation' }).optional(),
    photo: f.image({ label: 'Portrait', aspect: '3:4', maxWidth: 720 }).optional(),
  }), { label: 'Keynotes', itemLabel: 'name' }),
});

const session = f.group({
  start: f.text({ label: 'Starts', help: '24-hour IST, e.g. 09:30', max: 5 }),
  end: f.text({ label: 'Ends', help: '24-hour IST, e.g. 10:30', max: 5 }),
  type: f.select(['registration', 'ceremony', 'keynote', 'papers', 'posters', 'panel', 'break', 'social'], { label: 'Kind' }),
  title: f.text({ label: 'Title' }),
  room: f.text({ label: 'Room' }).optional(),
  track: f.text({ label: 'Track', help: 'For paper sessions: 01 to 04, so the track filter finds them', max: 2 }).optional(),
  note: f.text({ label: 'Note', help: 'e.g. Speaker to be announced' }).optional(),
}, { label: 'Session' });

const programme = defineGlobal({
  label: 'Programme',
  description: 'The schedule: days and their sessions, the venue, and whether the programme is provisional. Sessions with the same start time run in parallel.',
  schema: f.group({
    provisional: f.toggle({ label: 'Provisional', help: 'Shows the note below on the Schedule page' }),
    provisionalNote: f.longText({ label: 'Provisional note' }).optional(),
    firstDay: f.date({ label: 'First day' }),
    lastDay: f.date({ label: 'Last day' }),
    venue: f.group({ name: f.text({ label: 'Name' }), address: f.text({ label: 'Address' }), maps: f.url({ label: 'Map link' }) }, { label: 'Venue' }),
    days: f.list(f.group({
      date: f.date({ label: 'Date' }),
      label: f.text({ label: 'Tab label', help: 'e.g. Day 1', max: 20 }),
      theme: f.text({ label: 'Theme', max: 80 }),
      sessions: f.list(session, { label: 'Sessions', itemLabel: 'title', min: 1 }),
    }), { label: 'Days', itemLabel: 'label', min: 1 }),
  }),
});

const globals = {
  conference,
  'key-dates': keyDates,
  links,
  contact,
  menu,
  speakers,
  programme,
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
  blocks: [
    // home
    homeHero, aboutIntro, trackCards, timeline, steps, speakersBlock,
    // inner pages
    pageHero, cfpHero, submissionHero, scheduleHero,
    fitCards, trackTopics, reviewStack, format, ethics,
    checklist, stageWalk, tools, authorDates, faq, scheduleBoard,
    peopleGrid, trackChairs, statStrip, visionValues, values, numberedList, featureCards, mediaSplit, cta,
  ],
  globals,
  uploadsDir: 'public/img/uploads',
  // home is the page at /; the others are linked from the menu and from code
  fixedPages: ['home', 'committee', 'about-pes', 'call-for-papers', 'submission', 'schedule'],
  // pages with their own routes in app/(site): the editor can't create pages at these addresses
  reservedSlugs: ['tracks'],
  // content/pages/home.json is the page at /
  homePage: 'home',
});

export type Globals = GlobalsOf<typeof globals>;
export default site;
