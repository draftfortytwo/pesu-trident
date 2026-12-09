import type { Metadata, Viewport } from 'next';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/400-italic.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './globals.css';
import { SITE_URL, SITE_NAME, HOME_DESCRIPTION, OG_IMAGE, GOOGLE_VERIFICATION } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['TRIDENT 2027', 'PESU TRIDENT', 'IEEE conference', 'call for papers', 'cybersecurity conference', 'IoT conference', 'cyber-physical systems', 'trustworthy AI', 'digital forensics', 'PES University', 'Bengaluru', 'India', 'C-ISFCR', 'C-IoT'],
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_IN', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  ...(GOOGLE_VERIFICATION ? { verification: { google: GOOGLE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FBF9F5' };

// Hides the animated hero parts before first paint so they don't flash before
// GSAP reveals them. Skipped for reduced motion, and removed after 4s as a
// safety net if scripts fail to load.
const motionFlag = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){d.classList.remove('js-motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      {/* the site chrome (header, footer) is in app/(site)/layout.tsx, so the editor's preview route renders without it */}
      <body>{children}</body>
    </html>
  );
}
