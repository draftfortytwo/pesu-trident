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
  submissionsOpen: '2026-12-01',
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
  registration: { title: 'Registration', intro: 'Fees by category, what registration includes, how to pay and the early-bird deadline.' },
  'key-speakers': { title: 'Key Speakers', intro: 'Keynote speakers from academia, industry and government, with their talks.' },
  contact: { title: 'Contact Us', intro: 'The people to contact, email and phone, and how to find us.' },
};

/** Site-wide switches. homeOnly: links to other pages do nothing (set to false to turn them back on). */
export const site = { homeOnly: false };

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
  summary: string;
  topics: string[];
};

export const tracks: Track[] = [
  {
    id: '01', name: 'Trustworthy Systems', icon: 'shield', chair: 'Dr. Shruti Jadon', coChair: 'Dr. Sapna VM',
    summary: 'Security, cryptography, blockchain, privacy and digital trust across networks, software, cloud and mobile.',
    topics: [
      'Network and communication security, including zero trust, IDS/IPS and DDoS',
      'Cryptography, including post-quantum and lightweight cryptography',
      'Blockchain, distributed ledger technology and decentralised identity',
      'Software, cloud and mobile security, DevSecOps and supply-chain security',
      'Deepfake and media forensics',
      'Digital, network and cloud forensics, and evidence integrity',
      'Malware analysis',
      'Biometrics and digital identity',
      'Privacy',
    ],
  },
  {
    id: '02', name: 'Resilient Infrastructure', icon: 'grid', chair: 'Dr. Adithya B', coChair: 'Dr. Ashok Kumar Patil',
    summary: 'Cyber-physical and critical-infrastructure security, digital forensics, incident response, and dependable, fault-tolerant systems.',
    topics: [
      'Cyber-physical systems and OT security',
      'ICS, SCADA, smart grid and AMI security',
      'Industry 4.0 and 5.0, and critical-infrastructure protection',
      'Digital twins',
      'Dependable, fault-tolerant and self-healing systems',
    ],
  },
  {
    id: '03', name: 'Intelligent Systems', icon: 'chip', chair: 'Dr. Roopa Ravish', coChair: 'Dr. Swetha P',
    summary: 'Trustworthy AI, AI for security and the security of AI, plus autonomous and edge intelligence.',
    topics: [
      'Trustworthy and responsible AI, explainability and AI governance',
      'Robust and adversarial machine learning',
      'AI and ML for security: intrusion, malware, phishing, anomaly and fraud detection',
      'Zero-day attacks, incident response, threat intelligence, and SOC and SIEM analytics',
      'Security of AI: poisoning, model extraction, generative-AI misuse, LLM-agent safety and guardrails',
      'Autonomous vehicles, robotics and UAVs',
    ],
  },
  {
    id: '04', name: 'Digital Ecosystems and Networks', icon: 'globe', chair: 'Dr. Nagasundari S', coChair: 'Dr. Radhika',
    summary: 'IoT, edge, 5G/6G, non-terrestrial networks, and sustainable, humanitarian and societal digital infrastructure.',
    topics: [
      'IoT and IIoT architectures, platforms and security',
      'Edge and fog computing, and TinyML',
      '5G, 6G, non-terrestrial and satellite-integrated networks',
      'Network communication and network hardware/software attacks, ethical and malicious',
      'Green and energy-efficient networking',
      'Digital public infrastructure and humanitarian technology',
      'Smart agriculture, water, waste, climate and disaster resilience',
    ],
  },
];

/** Call for Papers page */
export const cfp = {
  scope: [
    'TRIDENT builds on the strengths of PES University’s Center for Information Security, Forensics and Cyber Resilience and its Center for Internet of Things. It showcases the convergence of cybersecurity, cyber-physical systems, AI, IT–IoT–OT, digital forensics and resilient digital infrastructure, along with the sustainability of these technologies.',
    'The conference seeks original, unpublished, technically rigorous research in one of four tracks.',
  ],
  welcome: [
    'A clear technical contribution, backed by sound methods and results',
    'Theoretical, experimental, systems-oriented or applied work',
    'Original and unpublished research',
  ],
  declined: [
    'Work outside the scope of the four tracks',
    'Purely descriptive or survey-only papers without new insight',
    'Work lacking technical depth or evaluation',
  ],
  primaryArea: 'Choose the primary subject area that best fits your contribution, so that reviewers with the right expertise are assigned.',
  indicative: 'The topic lists are indicative, not exhaustive. Work aligned with a track’s broader theme is welcome even if its specific topic isn’t listed.',
  review: [
    { title: 'Plagiarism screening', text: 'Every manuscript is screened for plagiarism before review.' },
    { title: 'Double-blind review', text: 'Remove names, affiliations, acknowledgements and anything else that identifies the authors. Write self-citations in the third person.' },
    { title: 'Judged on five criteria', text: 'Originality, technical depth, clarity, significance and relevance to the conference scope.' },
    { title: 'Author list is final', text: 'Authors can’t be reordered, added or removed after submission.' },
    { title: 'Desk rejection', text: 'Papers that break the formatting, page-limit or anonymisation rules are rejected without review.' },
    { title: 'Work-in-progress route', text: 'A paper that lacks sufficient depth may be moved to the work-in-progress and poster category. Authors then have one week to submit a shorter version.' },
  ],
  format: [
    'English, up to six printed pages in 10-point font, including figures and tables',
    'The IEEE conference template, strictly. LaTeX is preferred; the current IEEE Word template is accepted',
    'No author names on the submission. Names, affiliations and email addresses go in the camera-ready version only',
    'Submitted through Microsoft CMT, with every author listed in the portal',
    'Camera-ready papers generated from the template and checked on IEEE PDF eXpress, using the conference ID from the organisers',
    'The IEEE electronic copyright form, completed by authors of accepted papers when it becomes available',
  ],
  publication: 'Accepted and presented papers will be submitted to IEEE for possible inclusion in IEEE Xplore.',
  presentation: 'Every registered paper must be presented at the conference. Papers that are not presented will not appear in the proceedings.',
  ethics: [
    'Maintain professional competence, conduct, ethics and integrity, and keep your knowledge and skills current.',
    'Follow the conference rules, and avoid actions that could harm the public or the conference’s reputation.',
    'Treat committee members, speakers, delegates, reviewers and volunteers fairly. Discrimination on any protected basis is a serious violation.',
    'Act honestly, and don’t pursue personal gain at the conference’s expense.',
    'Understand publication ethics and follow publishers’ copyright policies.',
    'Don’t interfere with others’ contractual or legal rights, and avoid conflicts of interest.',
    'Protect confidential information and respect privacy.',
    'Use only legal and ethical means throughout the conference.',
  ],
};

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
  // paste the Microsoft CMT submission link here when ISFCR shares it; until then the buttons say it's coming
  cmt: '',
  pdfExpress: 'https://ieee-pdf-express.org',
  // the IEEE PDF eXpress conference ID, e.g. '12345X'; empty shows "To be announced"
  pdfExpressId: '',
  // the IEEE electronic copyright form link, shared with authors of accepted papers
  copyrightForm: '',
  instagram: 'http://instagram.com/isfcr.pesu',
  linkedin: 'https://www.linkedin.com/company/c-isfcr/',
};

/** Keynotes: replace `null` with { name, role, photo } as speakers are confirmed. */
export const speakers: ({ name: string; role: string; photo: string } | null)[] = [null, null, null, null];

export const contact = {
  email: null as string | null, // e.g. 'trident@pes.edu'
  phone: null as string | null,
};

/** Submission page: checklist, the four stages and common questions. */
export const submission = {
  intro: 'Everything you need to take a paper from draft to the conference: prepare it, submit it on Microsoft CMT, then send the camera-ready version once it’s accepted.',
  checklist: [
    { id: 'pages', text: 'Six pages or fewer in 10-point font, including figures and tables' },
    { id: 'template', text: 'Uses the IEEE conference template, LaTeX or the current Word version' },
    { id: 'english', text: 'Written in English' },
    { id: 'names', text: 'No author names, affiliations or email addresses' },
    { id: 'ack', text: 'Acknowledgements and anything else that identifies the authors removed' },
    { id: 'cite', text: 'Your own earlier work cited in the third person' },
    { id: 'track', text: 'The track that best fits the paper picked as its primary subject area' },
    { id: 'authors', text: 'Every author ready to be listed in CMT, in the final order' },
  ],
  stages: [
    {
      title: 'Prepare the paper',
      when: 'Before 15 February 2027',
      points: [
        'English, up to six printed pages in 10-point font, figures and tables included',
        'The IEEE conference template, strictly. LaTeX is preferred; the current IEEE Word template is accepted',
        'Anonymised for double-blind review: no names, affiliations, email addresses or acknowledgements, and self-citations in the third person',
        'Choose the track that best fits, so reviewers with the right expertise are assigned',
      ],
    },
    {
      title: 'Submit on Microsoft CMT',
      when: '1 December 2026 to 15 February 2027',
      points: [
        'Sign in to Microsoft CMT, or create an account',
        'Find PESU TRIDENT 2027 and start a new submission',
        'Choose your track as the primary subject area',
        'Add every author, in order. The author list can’t be changed after submission',
        'Upload the anonymised PDF and submit',
      ],
    },
    {
      title: 'Review and decision',
      when: 'Notification by 15 April 2027',
      points: [
        'Every manuscript is screened for plagiarism, then reviewed double-blind',
        'Papers are judged on originality, technical depth, clarity, significance and relevance to the conference scope',
        'Papers that break the formatting, page-limit or anonymity rules are rejected without review',
        'A paper that lacks sufficient depth may be moved to the work-in-progress and poster category, with one week to submit a shorter version',
      ],
    },
    {
      title: 'Camera-ready and present',
      when: 'By 5 June 2027',
      points: [
        'Prepare the final version in the IEEE template, now with names, affiliations and email addresses',
        'Check the PDF on IEEE PDF eXpress, using the conference ID from the organisers',
        'Complete the IEEE electronic copyright form when it becomes available',
        'Register for the conference',
        'Present the paper in person at PES University. Papers that are not presented will not appear in the proceedings',
      ],
    },
  ],
  faq: [
    { q: 'Can I change the author list after submitting?', a: 'No. Authors can’t be added, removed or reordered after submission, so list everyone in CMT, in the final order, before you submit.' },
    { q: 'Can my paper be longer than six pages?', a: 'No. Six printed pages, including figures and tables, is the limit. Papers over the limit are rejected without review.' },
    { q: 'Should my name be on the paper I submit?', a: 'No. Review is double-blind, so leave out names, affiliations, email addresses and acknowledgements, and cite your own work in the third person. Names go in only in the camera-ready version.' },
    { q: 'Can I use Word instead of LaTeX?', a: 'Yes. LaTeX with the IEEE conference template is preferred, but the current IEEE Word template is accepted.' },
    { q: 'What if my paper is moved to work-in-progress?', a: 'Reviewers may move a paper that lacks sufficient depth to the work-in-progress and poster category. You then have one week to submit a shorter version.' },
    { q: 'What happens if a paper isn’t presented?', a: 'Every registered paper must be presented at the conference. Papers that are not presented will not appear in the proceedings.' },
  ],
};

/**
 * Schedule. SAMPLE PROGRAMME: placeholder sessions until ISFCR publishes the real one.
 * Times are IST (24-hour). Sessions that share a start time run in parallel.
 * type: registration | ceremony | keynote | papers | posters | panel | break | social
 * track: '01'–'04' for paper sessions, so the track filter can find them.
 */
export type SessionType = 'registration' | 'ceremony' | 'keynote' | 'papers' | 'posters' | 'panel' | 'break' | 'social';
export type Session = { start: string; end: string; type: SessionType; title: string; room?: string; track?: string; note?: string };

export const schedule = {
  provisional: true,
  provisionalNote: 'This is a provisional programme. Final sessions, timings and rooms will be published after paper notification on 15 April 2027.',
  firstDay: '2027-07-05',
  lastDay: '2027-07-07',
  venue: {
    name: 'PES University, RR Campus',
    address: '100 Feet Ring Road, BSK III Stage, Bengaluru 560085',
    maps: 'https://www.google.com/maps/search/?api=1&query=PES+University+Ring+Road+Campus+Bengaluru',
  },
  days: [
    {
      date: '2027-07-05', label: 'Day 1', theme: 'Opening and keynotes',
      sessions: [
        { start: '08:30', end: '09:30', type: 'registration', title: 'Registration and welcome kits', room: 'Main foyer' },
        { start: '09:30', end: '10:30', type: 'ceremony', title: 'Inauguration', room: 'Main auditorium' },
        { start: '10:30', end: '11:30', type: 'keynote', title: 'Keynote 1', room: 'Main auditorium', note: 'Speaker to be announced' },
        { start: '11:30', end: '11:45', type: 'break', title: 'Tea break' },
        { start: '11:45', end: '13:15', type: 'papers', title: 'Paper session 1A', track: '01', room: 'Hall A' },
        { start: '11:45', end: '13:15', type: 'papers', title: 'Paper session 1B', track: '02', room: 'Hall B' },
        { start: '13:15', end: '14:15', type: 'break', title: 'Lunch' },
        { start: '14:15', end: '15:45', type: 'papers', title: 'Paper session 1C', track: '03', room: 'Hall A' },
        { start: '14:15', end: '15:45', type: 'papers', title: 'Paper session 1D', track: '04', room: 'Hall B' },
        { start: '15:45', end: '16:00', type: 'break', title: 'Tea break' },
        { start: '16:00', end: '17:00', type: 'panel', title: 'Panel: Building trust into intelligent systems', room: 'Main auditorium' },
      ],
    },
    {
      date: '2027-07-06', label: 'Day 2', theme: 'Papers and posters',
      sessions: [
        { start: '09:00', end: '10:00', type: 'keynote', title: 'Keynote 2', room: 'Main auditorium', note: 'Speaker to be announced' },
        { start: '10:00', end: '11:30', type: 'papers', title: 'Paper session 2A', track: '01', room: 'Hall A' },
        { start: '10:00', end: '11:30', type: 'papers', title: 'Paper session 2B', track: '03', room: 'Hall B' },
        { start: '11:30', end: '11:45', type: 'break', title: 'Tea break' },
        { start: '11:45', end: '13:15', type: 'papers', title: 'Paper session 2C', track: '02', room: 'Hall A' },
        { start: '11:45', end: '13:15', type: 'papers', title: 'Paper session 2D', track: '04', room: 'Hall B' },
        { start: '13:15', end: '14:15', type: 'break', title: 'Lunch' },
        { start: '14:15', end: '15:45', type: 'posters', title: 'Work-in-progress and poster session', room: 'Exhibition hall' },
        { start: '15:45', end: '16:00', type: 'break', title: 'Tea break' },
        { start: '16:00', end: '17:30', type: 'papers', title: 'Paper session 2E', track: '01', room: 'Hall A' },
        { start: '16:00', end: '17:30', type: 'papers', title: 'Paper session 2F', track: '02', room: 'Hall B' },
        { start: '19:00', end: '21:00', type: 'social', title: 'Conference dinner', room: 'Venue to be announced' },
      ],
    },
    {
      date: '2027-07-07', label: 'Day 3', theme: 'Keynote and closing',
      sessions: [
        { start: '09:00', end: '10:00', type: 'keynote', title: 'Keynote 3', room: 'Main auditorium', note: 'Speaker to be announced' },
        { start: '10:00', end: '11:30', type: 'papers', title: 'Paper session 3A', track: '03', room: 'Hall A' },
        { start: '10:00', end: '11:30', type: 'papers', title: 'Paper session 3B', track: '04', room: 'Hall B' },
        { start: '11:30', end: '11:45', type: 'break', title: 'Tea break' },
        { start: '11:45', end: '13:00', type: 'panel', title: 'Industry panel: Resilience at scale', room: 'Main auditorium' },
        { start: '13:00', end: '14:00', type: 'break', title: 'Lunch' },
        { start: '14:00', end: '15:00', type: 'ceremony', title: 'Best paper awards and valedictory', room: 'Main auditorium' },
      ],
    },
  ] as { date: string; label: string; theme: string; sessions: Session[] }[],
};

/** Committee. Monograms stand in for photos; add photo: '/img/people/...' to a person to show one later. */
export type Person = { name: string; role?: string; org: string; tag?: string; photo?: string };

export const committee = {
  chiefPatron: { name: 'Prof. Jawahar D', role: 'Chancellor', org: 'PES University', photo: 'https://pes.edu/wp-content/uploads/2025/09/PROF.-JAWAHAR-DORESWAMY-960X960-1-400x400-1.jpg' } as Person,
  patrons: [
    { name: 'Prof. Ajoy Kumar', role: 'COO', org: 'PES Institutions', photo: 'https://pes.edu/wp-content/uploads/2025/09/prof-ajoy-kumar-1.jpg' },
    { name: 'Dr. Suryaprasad J', role: 'Vice Chancellor', org: 'PES University', photo: 'https://pes.edu/wp-content/uploads/2025/06/dr-j-suryaprasad-400x400-1.jpg' },
    { name: 'Dr. Sridhar KS', role: 'Registrar', org: 'PES University', photo: 'https://pes.edu/wp-content/uploads/2025/09/Registrar-1-600x600.jpg' },
    { name: 'Dr. Nagarjuna S', role: 'Pro-VC', org: 'PES University', photo: 'https://0.academia-photos.com/180991913/151882068/141473953/s200_nagarjuna.sadineni.jpg' },
    { name: 'Dr. Shishir Nagaraja', role: 'Pro-VC', org: 'PES University', photo: 'https://media.licdn.com/dms/image/v2/D4E03AQHo0f2hNiM-gA/profile-displayphoto-shrink_200_200/B4EZWKHF.WHMAc-/0/1741778870578?e=2147483647&v=beta&t=EUjurJrrGiQTHRjFk6PkAlMePW23NQXetje-e0UUmtI' },
  ] as Person[],
  advisors: [
    { name: 'Dr. SS Iyengar', org: 'Florida International University', tag: 'USA' },
    { name: 'Dr. Vir Phoha', org: 'Syracuse University', tag: 'USA' },
    { name: 'Dr. Nippun Kumaar', org: 'IEEE RAS', tag: 'IEEE' },
    { name: 'Dr. Shikha Tripathi', org: 'PES University', tag: 'IEEE' },
  ] as Person[],
  generalChair: { name: 'Prof. Prasad Honnavalli', role: 'Organising', org: 'PES University' } as Person,
  technical: [
    { name: 'Dr. Adithya B', org: 'PES University' },
    { name: 'Dr. Ashok Kumar Patil', org: 'PES University' },
    { name: 'Dr. Shruti Jadon', org: 'PES University' },
    { name: 'Dr. Mehala N', org: 'Vidyashilp University', tag: 'IEEE' },
    { name: 'Dr. Sapna VM', org: 'PES University' },
    { name: 'Dr. Swetha P', org: 'PES University' },
    { name: 'Dr. Radhika', org: 'PES University' },
    { name: 'Vishal Rathod', org: 'CDAC', tag: 'IEEE' },
  ] as Person[],
  roles: [
    { name: 'Dr. Nagasundari S', role: 'Publications', org: 'PES University' },
    { name: 'Dr. Roopa Ravish', role: 'Finance', org: 'PES University' },
  ] as Person[],
};
