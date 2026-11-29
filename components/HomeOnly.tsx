'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';

/**
 * While site.homeOnly is true, links to other pages on this site quietly do nothing.
 * Nothing changes visually; links within the home page and links to other sites still work.
 */
export default function HomeOnly() {
  useEffect(() => {
    if (!site.homeOnly) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname !== '/') {
        e.preventDefault();
        e.stopPropagation(); // stops Next's link handler too
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
