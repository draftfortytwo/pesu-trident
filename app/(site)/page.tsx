import { RenderBlocks } from '@draft42/convergence-kit/react';
import { content } from '@/lib/content';
import renderers from '@/blocks/renderers';
import { conference, milestones, tracks } from '@/content/site';
import { pageMeta, HOME_TITLE, HOME_DESCRIPTION, SITE_URL, SITE_NAME } from '@/lib/seo';

export const metadata = pageMeta({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: '/' });

/** What search engines read about the conference: an academic event with dates, venue, organisers and the call for papers. */
function eventJsonLd() {
  // the event runs from the workshop day to the last conference day
  const conf = milestones.find(m => m.hero === 'Conference');
  const workshop = milestones.find(m => m.title === 'Workshop');
  const confStart = conf?.date ?? '2027-07-06';
  const start = workshop?.date ?? confStart;
  const end = new Date(new Date(confStart).getTime() + 86400000).toISOString().slice(0, 10);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: SITE_NAME,
    alternateName: `International Conference on ${conference.fullName}`,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/og.png`,
    startDate: start,
    endDate: end,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'PES University, RR Campus',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '100 Feet Ring Road, BSK III Stage',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560085',
        addressCountry: 'IN',
      },
    },
    organizer: [
      { '@type': 'Organization', name: 'Center for Information Security, Forensics and Cyber Resilience (C-ISFCR), PES University', url: 'https://isfcr.pes.edu' },
      { '@type': 'Organization', name: 'Center for Internet of Things (C-IoT), PES University', url: 'https://iot.pes.edu' },
    ],
    sponsor: [
      { '@type': 'Organization', name: 'IEEE Bangalore Section' },
      { '@type': 'Organization', name: 'IEEE Robotics and Automation Society' },
    ],
    about: tracks.map(t => t.name),
  };
}

/** The home page: content/pages/home.json. (Its sections animate themselves, so no PageReveal wrapper.) */
export default function Home() {
  const page = content.page('home');
  const globals = Object.fromEntries(page.blocks.flatMap(b => Object.entries(content.globalsFor(b.type))));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd()) }} />
      <RenderBlocks blocks={page.blocks} renderers={renderers} globals={globals} />
    </>
  );
}
