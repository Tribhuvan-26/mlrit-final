import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import {
  PLACEMENTS_CERTIFICATION,
  PLACEMENTS_DRIVES,
  PLACEMENTS_HERO,
  PLACEMENTS_MOUS,
  PLACEMENTS_OVERVIEW,
  PLACEMENTS_READINESS,
  PLACEMENTS_RECRUITERS,
  PLACEMENTS_SHARED,
  PLACEMENTS_STATISTICS,
  PLACEMENTS_SUPPORT,
} from './placements-data';
import { PLACEMENTS_ALUMNI } from './placements-data-alumni';

/** New sections, keyed `page/section`. */
export const PLACEMENTS_SECTIONS = {
  'placements/shared': auto('Placements — Contact card and section menu', '/placements/overview', PLACEMENTS_SHARED, {
    dialNumber: 'Number dialled when the mobile is tapped',
    menu: 'Section menu',
    'menu.href': 'Link',
  }),
  'placements/overview-hero': auto('Placements — Overview hero', '/placements/overview', PLACEMENTS_HERO, {
    statWord: 'Word after each figure number (01 · Highlight)',
    'stats.sub': 'Sub-label',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const PLACEMENTS_EXTRA: Record<string, Extra> = {
  'placements/overview': {
    data: PLACEMENTS_OVERVIEW,
    labels: {
      headingLead: 'Main heading (before "begin.")',
      dropCap: 'Large first letter',
      metricWord: 'Word after each figure number (01 · Metric)',
      reasonsHeading: 'Reasons heading (before "placements apart.")',
      reasonWord: 'Word after each reason number (01 · Reason)',
      exploreHeading: 'Explore heading (before "MLRIT placements.")',
      exploreWord: 'Word after each card number (01 · Explore)',
      'exploreCards.desc': 'Description',
      'exploreCards.href': 'Link',
    },
  },
  'placements/statistics': { data: PLACEMENTS_STATISTICS },
  'placements/drives': {
    data: PLACEMENTS_DRIVES,
    labels: { photos: 'Photos (the first one is shown full width)', 'photos.src': 'Photo', 'photos.alt': 'Photo description' },
  },
  'placements/global-certification': {
    data: PLACEMENTS_CERTIFICATION,
    labels: {
      certCards: 'Certifications',
      'certCards.studentsCount': 'Students certified (leave empty to list it under More programmes, logo only)',
      'certCards.logoSrc': 'Logo',
      whyCards: 'Why it matters cards',
    },
  },
  'placements/industry-readiness': {
    data: PLACEMENTS_READINESS,
    labels: { modules: 'Preparation areas', branches: 'Branch-wise training' },
  },
  'placements/mous': { data: PLACEMENTS_MOUS, labels: { packagePrefix: 'Text before the package' } },
  'placements/recruiters': {
    data: PLACEMENTS_RECRUITERS,
    labels: { names: 'Recruiter names', mouPackagePrefix: 'Text before the MoU package' },
  },
  'placements/support': { data: PLACEMENTS_SUPPORT },
  'placements/alumni': {
    data: PLACEMENTS_ALUMNI,
    labels: {
      headingLead: 'Heading (before "Member.")',
      introSecond: 'Second paragraph',
      countries: 'Globe countries',
      'countries.flag': 'Flag emoji',
      'countries.lat': 'Latitude',
      'countries.lon': 'Longitude',
      companies: 'Globe companies',
      'companies.country': 'Country (spelled as in Globe countries)',
    },
  },
};
