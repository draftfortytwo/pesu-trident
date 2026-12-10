/**
 * Site settings that belong to the design (logos, page switches), plus typed
 * access to the site-wide content in content/globals/*.json.
 *
 * All editable content lives in content/pages/*.json (pages made of blocks)
 * and content/globals/*.json (site-wide content), edited through Loop and
 * checked by `npm run content:check` before every build.
 *
 * Dates use ISO format (YYYY-MM-DD). The "Next" pill on the timeline and the
 * countdowns are worked out from these dates on the visitor's device, so
 * nothing needs updating as deadlines pass.
 */

import tracksJson from './globals/tracks.json';
import conferenceJson from './globals/conference.json';
import keyDatesJson from './globals/key-dates.json';
import linksJson from './globals/links.json';
import contactJson from './globals/contact.json';
import menuJson from './globals/menu.json';
import programmeJson from './globals/programme.json';

export const conference = conferenceJson;

export type NavItem = { label: string; href: string };
export const nav: NavItem[] = menuJson;

/** Pages not built yet: they render a "coming soon" page in the site's style. A content page with the same address replaces it. */
export const comingSoon: Record<string, { title: string; intro: string }> = {
  registration: { title: 'Registration', intro: 'Fees by category, what registration includes, how to pay and the early-bird deadline.' },
  'key-speakers': { title: 'Key Speakers', intro: 'Keynote speakers from academia, industry and government, with their talks.' },
  contact: { title: 'Contact Us', intro: 'The people to contact, email and phone, and how to find us.' },
};

/**
 * Site-wide switches.
 * homeOnly: every link to another page does nothing (for home-page-only demos).
 * disabledPages: links to these pages do nothing, though they look normal. Remove a slug to switch its links back on.
 */
export const site = { homeOnly: false, disabledPages: ['key-speakers', 'contact'] as string[] };

/** The event logo (full lockup: compass, PES University Trident, 2027). */
export const logo = {
  src: '/img/trident-logo.svg', alt: 'PES University Trident 2027', w: 797, h: 198,
  // the same logo in two pieces, so the header can animate the compass on its own
  emblem: '/img/trident-emblem.svg', wordmark: '/img/trident-wordmark.svg', wordmarkW: 599,
};

export const hosts = {
  hostedBy: { name: 'PES University', logo: '/img/pes-logo.svg', w: 334, h: 156 },
  coSponsors: [
    { name: 'IEEE Bangalore Section', logo: '/img/ieee-bangalore.webp', w: 558, h: 119, className: 'logo-blr' },
    { name: 'IEEE Robotics and Automation Society', logo: '/img/ieee-ras.webp', w: 640, h: 256, className: 'logo-ras' },
  ],
};

export type Track = {
  id: string; // "01"…"04", also the URL: /tracks/01
  name: string;
  icon: 'shield' | 'grid' | 'chip' | 'globe';
  chair: string;
  coChair: string;
  summary: string;
  topics: string[];
};
export const tracks = tracksJson as Track[];

/** `hero` + `short`: the milestone also appears in the home hero's date line, with that short title and date. */
export type Milestone = { date: string; label: string; title: string; text: string; key?: boolean; hero?: string; short?: string };
export const milestones: Milestone[] = keyDatesJson;

export const links = { ...linksJson, pdfExpressId: (linksJson as { pdfExpressId?: string }).pdfExpressId ?? '' };

/** Where every Registration link goes: the Microsoft CMT portal when it's set (Links → cmt), otherwise the Registration page. */
export const registrationHref = links.cmt || '/registration';

export const contact = {
  /** For all conference communication. */
  email: (contactJson as { email?: string }).email ?? null,
  /** The conference chair. */
  chairEmail: (contactJson as { chairEmail?: string }).chairEmail ?? null,
  phone: (contactJson as { phone?: string }).phone ?? null,
};

export type SessionType = 'registration' | 'ceremony' | 'keynote' | 'papers' | 'posters' | 'panel' | 'break' | 'social';
export type Session = { start: string; end: string; type: SessionType; title: string; room?: string; track?: string; note?: string };
export type Programme = {
  provisional: boolean;
  provisionalNote?: string;
  firstDay: string;
  lastDay: string;
  venue: { name: string; address: string; maps: string };
  days: { date: string; label: string; theme: string; sessions: Session[] }[];
};
export const schedule = programmeJson as Programme;

/** Committee: the page's content is in content/pages/committee.json. */
export type Person = { name: string; role?: string; org: string; tag?: string; photo?: string };
