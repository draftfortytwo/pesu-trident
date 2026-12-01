import { defineRenderers } from '@draft42/convergence-kit/react';
import site from '@/convergence.config';
import PageHero from './page-hero/PageHero';
import PeopleGrid from './people-grid/PeopleGrid';
import TrackChairs from './track-chairs/TrackChairs';
import CtaBlock from './cta/CtaBlock';
import StatStrip from './stat-strip/StatStrip';
import VisionValues from './vision-values/VisionValues';
import FeatureCards from './feature-cards/FeatureCards';
import MediaSplit from './media-split/MediaSplit';
import NumberedList from './numbered-list/NumberedList';
import Values from './values/Values';

/** Block type → the component that draws it. Every block in convergence.config.ts needs one. */
export default defineRenderers(site, {
  'page-hero': PageHero,
  'people-grid': PeopleGrid,
  'track-chairs': TrackChairs,
  'stat-strip': StatStrip,
  'vision-values': VisionValues,
  'feature-cards': FeatureCards,
  'media-split': MediaSplit,
  'numbered-list': NumberedList,
  values: Values,
  cta: CtaBlock,
});
