import { defineRenderers } from '@draft42/convergence-kit/react';
import site from '@/convergence.config';
import PageHero from './page-hero/PageHero';
import PeopleGrid from './people-grid/PeopleGrid';
import TrackChairs from './track-chairs/TrackChairs';
import CtaBlock from './cta/CtaBlock';
import HomeHero from './home-hero/HomeHero';
import AboutIntro from './about-intro/AboutIntro';
import TrackCards from './track-cards/TrackCards';
import Timeline from './timeline/Timeline';
import Steps from './steps/Steps';
import SpeakersBlock from './speakers/SpeakersBlock';
import CfpHero from './cfp-hero/CfpHero';
import FitCards from './fit-cards/FitCards';
import TrackTopics from './track-topics/TrackTopics';
import ReviewStackBlock from './review-stack/ReviewStackBlock';
import Format from './format/Format';
import Ethics from './ethics/Ethics';
import SubmissionHero from './submission-hero/SubmissionHero';
import Checklist from './checklist/Checklist';
import StageWalkBlock from './stage-walk/StageWalkBlock';
import Tools from './tools/Tools';
import AuthorDates from './author-dates/AuthorDates';
import Faq from './faq/Faq';
import ScheduleHero from './schedule-hero/ScheduleHero';
import ScheduleBoardBlock from './schedule-board/ScheduleBoardBlock';

import StatStrip from './stat-strip/StatStrip';
import VisionValues from './vision-values/VisionValues';
import FeatureCards from './feature-cards/FeatureCards';
import MediaSplit from './media-split/MediaSplit';
import NumberedList from './numbered-list/NumberedList';
import Values from './values/Values';

/** Block type → the component that draws it. Every block in convergence.config.ts needs one. */
export default defineRenderers(site, {
  'home-hero': HomeHero,
  'about-intro': AboutIntro,
  'track-cards': TrackCards,
  'timeline': Timeline,
  'steps': Steps,
  'speakers': SpeakersBlock,
  'cfp-hero': CfpHero,
  'fit-cards': FitCards,
  'track-topics': TrackTopics,
  'review-stack': ReviewStackBlock,
  'format': Format,
  'ethics': Ethics,
  'submission-hero': SubmissionHero,
  'checklist': Checklist,
  'stage-walk': StageWalkBlock,
  'tools': Tools,
  'author-dates': AuthorDates,
  'faq': Faq,
  'schedule-hero': ScheduleHero,
  'schedule-board': ScheduleBoardBlock,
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
