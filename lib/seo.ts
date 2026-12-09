import type { Metadata } from 'next';
import { conference, tracks } from '@/content/site';

/** The site's one official address. Every page names its URL here as canonical, so the vercel.app copy never competes in search. */
export const SITE_URL = 'https://trident.pes.edu';

/** Google Search Console "HTML tag" verification code (just the content value). Leave empty until there is one. */
export const GOOGLE_VERIFICATION = '';

export const SITE_NAME = `${conference.short} ${conference.year}`;

/** The search-result title for the home page, with the words people actually search for. */
export const HOME_TITLE = `${SITE_NAME} | Cybersecurity, IoT and AI Conference, Bengaluru`;

export const HOME_DESCRIPTION =
  `IEEE co-sponsored international conference on trustworthy, resilient and intelligent digital systems. ` +
  `${conference.dates}, PES University, Bengaluru. Papers due ${conference.paperDeadlineLabel}.`;

export const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: `${SITE_NAME}, ${conference.dates}, PES University, Bengaluru` };

/** Metadata for one page: title, description, canonical address and link preview. */
export function pageMeta({ title, description, path, noindex }: { title: string; description?: string; path: string; noindex?: boolean }): Metadata {
  const fullTitle = path === '/' ? title : `${title} · ${SITE_NAME}`;
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', url: path, title: fullTitle, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [OG_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
