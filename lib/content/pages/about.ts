import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import {
  ABOUT_OVERVIEW, COMPOSITION, INTERNAL_GOVERNANCE, MLRIT_STORY, RANKINGS_TEXT, TIMELINE_TEXT, VISION_MISSION,
} from './about-data';
import { ABOUT_NAV } from './about-data-nav';

/** New sections, keyed `page/section`. */
export const ABOUT_SECTIONS = {
  'about/composition': auto('About — Composition (Deans and HoDs)', '/about/composition', COMPOSITION, {
    headerEyebrow: 'Page header: small heading',
    headerTitle: 'Page header: title',
    headerItalic: 'Page header: title, italic part',
    headerIntro: 'Page header: intro',
    eyebrow: 'Small heading',
    titleLead: 'Heading',
    titleAccent: 'Heading, italic part',
    'people.group': 'Group heading (people with the same text are shown together)',
    'people.department': 'Wing or department',
    'people.photo': 'Photo (leave empty to use the photo of the faculty profile below)',
    'people.borderless': 'Photo has no white border around it',
    'people.facultySlug': 'Faculty profile (last part of its /faculty/… address)',
  }),
  'about/quick-nav': auto('About — Menu tabs', '/about', ABOUT_NAV, {
    'tabs.href': 'Link',
    jumpLinks: 'Links to the parts of a page',
    'jumpLinks.page': 'Page it appears on',
    'jumpLinks.anchor': 'Part of the page (do not change for existing rows)',
  }),
  'admissions/mlrit-story': auto('Admissions — Why MLRIT: M L R I T letters', '/admissions/why-mlrit', MLRIT_STORY, {
    'letters.label': 'Word',
    'letters.desc': 'Description',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const ABOUT_EXTRA: Record<string, Extra> = {
  'about/overview': {
    data: ABOUT_OVERVIEW,
    labels: {
      stats: 'Number cards',
      foundedLead: 'Paragraph 1, before the founder’s name',
      foundedMiddle: 'Paragraph 1, before the society’s name',
      growthLead: 'Paragraph 2, before “autonomous status”',
      growthMiddle: 'Paragraph 2, after “autonomous status”',
      alumniLead: 'Paragraph 3, before the closing italic text',
      legacyLink: 'Link of “Read our full legacy”',
      timelineLink: 'Link of “View timeline”',
      pillarsHeading: 'Pillars heading',
    },
  },
  'about/vision-mission': { data: VISION_MISSION, labels: { valueNames: 'Core values list' } },
  'about/rankings-awards': { data: RANKINGS_TEXT, labels: { awardsHeading: 'Awards heading' } },
  'about/timeline': {
    data: TIMELINE_TEXT,
    labels: { eyebrow: 'Small heading', titleLead: 'Heading', titleAccent: 'Heading, italic part' },
  },
  'about/internal-governance': {
    data: INTERNAL_GOVERNANCE,
    labels: {
      headingLead: 'Heading, before the italic part',
      leaders: 'Leaders',
      'leaders.image': 'Photo',
      'leaders.accent': 'Accent colour (e.g. #01741f)',
      'leaders.video': 'Video link (.mp4; leave empty for no play button)',
      playLabel: 'Play button text',
    },
  },
};
