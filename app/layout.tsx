import type { Metadata, Viewport } from 'next';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/400-italic.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomeOnly from '@/components/HomeOnly';
import { conference } from '@/content/site';

export const metadata: Metadata = {
  title: { default: `${conference.short} ${conference.year}`, template: `%s · ${conference.short} ${conference.year}` },
  description: `${conference.short} ${conference.year}, the International Conference on ${conference.fullName}, at PES University, Bengaluru.`,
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
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <HomeOnly />
      </body>
    </html>
  );
}
