import { defineRenderers } from '@draft42/convergence-kit/react';
import site from '@/convergence.config';
import PageHero from './page-hero/PageHero';
import PeopleGrid from './people-grid/PeopleGrid';
import TrackChairs from './track-chairs/TrackChairs';
import CtaBlock from './cta/CtaBlock';

/** Block type → the component that draws it. Every block in convergence.config.ts needs one. */
export default defineRenderers(site, {
  'page-hero': PageHero,
  'people-grid': PeopleGrid,
  'track-chairs': TrackChairs,
  cta: CtaBlock,
});
