import type { MetadataRoute } from 'next';
import { content } from '@/lib/content';
import { tracks } from '@/content/site';
import { SITE_URL } from '@/lib/seo';

/** /sitemap.xml: every built page. Pages not built yet (registration, speakers, contact) join once they have content. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = content.pageSlugs().filter(s => s !== 'home');
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...pages.map(s => ({
      url: `${SITE_URL}/${s}`, lastModified: now, changeFrequency: 'weekly' as const,
      priority: s === 'call-for-papers' || s === 'submission' ? 0.9 : 0.7,
    })),
    ...tracks.map(t => ({ url: `${SITE_URL}/tracks/${t.id}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
