/**
 * All site content lives here. Edit text, dates, people and links in this file;
 * the components pick the changes up automatically.
 *
 * Dates use ISO format (YYYY-MM-DD). The "Next" pill on the timeline and the
 * countdown in the call-to-action panel are worked out from these dates on the
 * visitor's device, so nothing needs updating as deadlines pass.
 */

export const conference = {
  short: 'PESU TRIDENT',
  year: '2027',
  fullName:
    'Trustworthy, Resilient, Intelligent Digital Ecosystems and Networked Technologies',
  // the seven capitals that spell TRIDENT, lit in orange in the hero
  acronymWords: ['Trustworthy,', 'Resilient,', 'Intelligent', 'Digital', 'Ecosystems', 'and', 'Networked', 'Technologies'],
  dates: '5–7 July 2027', // to be confirmed with ISFCR (the old page also says 5–6 July)
  venue: 'In person, Bengaluru',
  paperDeadline: '2027-02-15',
  paperDeadlineLabel: '15 February 2027',
  submissionsOpenLabel: '1 December 2026',
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About PES', href: '/about-pes' },
  { label: 'Committee', href: '/committee' },
  { label: 'Call for Papers', href: '/call-for-papers' },
  { label: 'Submission', href: '/submission' },
  { label: 'Registration', href: '/registration' },
  { label: 'Key Speakers', href: '/key-speakers' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Contact Us', href: '/contact' },
];

/** Pages not built yet: they render a "coming soon" page in the site's style. */
export const comingSoon: Record<string, { title: string; intro: string }> = {
  'about-pes': { title: 'About PES', intro: 'PES University, its research centres C-ISFCR and C-IoT, the campus and how to reach it.' },
  committee: { title: 'Committee', intro: 'The chief patron, patrons, advisors, general and technical chairs, and the chairs of each track.' },
  'call-for-papers': { title: 'Call for Papers', intro: 'The full scope of the conference, every topic in each of the four tracks, the review process and the code of ethics.' },
  submission: { title: 'Submission', intro: 'Step-by-step guidelines: the IEEE template, Microsoft CMT, anonymity, IEEE PDF eXpress, the copyright form and presentation.' },
  registration: { title: 'Registration', intro: 'Fees by category, what registration includes, how to pay and the early-bird deadline.' },
  'key-speakers': { title: 'Key Speakers', intro: 'Keynote speakers from academia, industry and government, with their talks.' },
  schedule: { title: 'Schedule', intro: 'The day-by-day programme for the three days of the conference.' },
  contact: { title: 'Contact Us', intro: 'The people to contact, email and phone, and how to find us.' },
};

export const hosts = {
  hostedBy: { name: 'PES University', logo: '/img/pes-logo.svg', w: 334, h: 156 },
  coSponsors: [
    { name: 'IEEE Bangalore Section', logo: '/img/ieee-bangalore.webp', w: 558, h: 119, className: 'logo-blr' },
    { name: 'IEEE Robotics and Automation Society', logo: '/img/ieee-ras.webp', w: 640, h: 256, className: 'logo-ras' },
  ],
};

export const about = {
  statement: ['Trusted, intelligent and resilient ', 'cyber-physical ecosystems.'],
  facts: [
    { value: '4', label: 'Research tracks' },
    { value: '3', label: 'Days, in person in Bengaluru' },
    { value: 'IEEE', label: 'Accepted papers submitted to IEEE Xplore' },
    { value: 'Blind', label: 'Double-blind peer review for every submission' },
  ],
};

export type Track = {
  id: string; // "01"…"04", also the URL: /tracks/01
  name: string;
  icon: 'shield' | 'grid' | 'chip' | 'globe';
  chair: string;
  coChair: string;
  topics: string[];
};

export const tracks: Track[] = [
  {
    id: '01', name: 'Trustworthy Systems', icon: 'shield', chair: 'Dr. Shruti Jadon', coChair: 'Dr. Sapna VM',
    topics: ['Network security, zero trust, IDS and IPS', 'Post-quantum and lightweight cryptography', 'Blockchain and decentralised identity', 'Software, cloud and supply-chain security', 'Deepfake, media and digital forensics', 'Malware analysis, biometrics and privacy'],
  },
  {
    id: '02', name: 'Resilient Infrastructure', icon: 'grid', chair: 'Dr. Adithya B', coChair: 'Dr. Ashok KP',
    topics: ['Cyber-physical systems and OT security', 'ICS, SCADA, smart grid and AMI security', 'Industry 4.0 and 5.0', 'Critical-infrastructure protection', 'Digital twins', 'Fault-tolerant and self-healing systems'],
  },
  {
    id: '03', name: 'Intelligent Systems', icon: 'chip', chair: 'Dr. Roopa R', coChair: 'Dr. Swetha P',
    topics: ['Trustworthy, explainable and governed AI', 'Robust and adversarial machine learning', 'AI for security, SOC and SIEM analytics', 'Threat intelligence and incident response', 'Security of AI and LLM-agent safety', 'Autonomous vehicles, robotics and UAVs'],
  },
  {
    id: '04', name: 'Digital Ecosystems and Networks', icon: 'globe', chair: 'Dr. Nagasundari S', coChair: 'Dr. Radhika',
    topics: ['IoT and IIoT architectures and security', 'Edge and fog computing, TinyML', '5G, 6G and non-terrestrial networks', 'Green networking', 'Digital public infrastructure', 'Climate, water and disaster resilience'],
  },
];

export type Milestone = { date: string; label: string; title: string; text: string; key?: boolean };

export const milestones: Milestone[] = [
  { date: '2026-12-01', label: '1 December 2026', title: 'Submissions open', text: 'Full-length manuscripts are accepted on Microsoft CMT.' },
  { date: '2027-02-15', label: '15 February 2027', title: 'Paper submission deadline', text: 'Last date to submit a full-length manuscript.', key: true },
  { date: '2027-04-15', label: '15 April 2027', title: 'Notification of acceptance', text: 'Authors hear whether their paper has been accepted.' },
  { date: '2027-05-10', label: '10 May 2027', title: 'Early-bird registration closes', text: 'Register by this date for the early-bird fee.' },
  // registration close date to be confirmed with ISFCR (the old page says 5 June 2026)
  { date: '2027-06-05', label: '5 June 2027', title: 'Camera-ready and copyright', text: 'Final manuscript checked with IEEE PDF eXpress, plus the IEEE copyright form. Registration also closes.' },
  { date: '2027-07-05', label: '5–7 July 2027', title: 'The conference', text: 'Three days in person at PES University, Bengaluru.', key: true },
];

export const submissionSteps = [
  { title: 'Prepare', text: 'Up to six pages including figures and tables, in English, using the IEEE conference template. Remove author names and affiliations.' },
  { title: 'Submit', text: 'Upload your manuscript on Microsoft CMT by', strong: '15 February 2027', after: '.' },
  { title: 'Review', text: 'Every paper is screened for plagiarism, then reviewed double-blind for originality, depth and relevance.' },
  { title: 'Camera-ready and present', text: 'Accepted papers are checked with IEEE PDF eXpress and sent with the IEEE copyright form by', strong: '5 June 2027', after: '. At least one author registers and presents in person.' },
];

export const links = {
  ieeeTemplates: 'https://www.ieee.org/conferences/publishing/templates.html',
  instagram: 'http://instagram.com/isfcr.pesu',
  linkedin: 'https://www.linkedin.com/company/c-isfcr/',
};

/** Keynotes: replace `null` with { name, role, photo } as speakers are confirmed. */
export const speakers: ({ name: string; role: string; photo: string } | null)[] = [null, null, null, null];

export const contact = {
  email: null as string | null, // e.g. 'trident@pes.edu'
  phone: null as string | null,
};
