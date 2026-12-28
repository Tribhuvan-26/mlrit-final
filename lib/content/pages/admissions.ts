import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import { ACADEMICS_OVERVIEW, ADMISSIONS_OVERVIEW, B_CATEGORY, BY_DEGREE, FEES } from './admissions-data';
import { COUNSELLING, POLICIES, SCHOLARSHIPS, SUPPORT } from './admissions-data-guides';
import { ACADEMICS_QUICK_NAV, ADMISSIONS_QUICK_NAV } from './admissions-data-nav';
import { WHY_MLRIT } from './admissions-data-why';

const NAV_LABELS = {
  links: 'Menu links',
  sectionLinks: 'Links to parts of a page (shown on that page only)',
  'sectionLinks.page': 'Shown on page',
  'sectionLinks.anchor': 'Part of the page (do not change)',
};

/** New sections, keyed `page/section`. */
export const ADMISSIONS_SECTIONS = {
  'admissions/quick-nav': auto('Admissions — Page menu', '/admissions/counselling', ADMISSIONS_QUICK_NAV, NAV_LABELS),
  'academics/quick-nav': auto('Academics — Page menu', '/academics', ACADEMICS_QUICK_NAV, NAV_LABELS),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const ADMISSIONS_EXTRA: Record<string, Extra> = {
  'admissions/overview': {
    data: ADMISSIONS_OVERVIEW,
    labels: {
      whyMlritLink: 'Why MLRIT button link',
      bCategoryLink: 'B-Category button link',
      stepWord: '"Step" (as in Step 1 of 5)',
      stepOfWord: '"of" (as in Step 1 of 5)',
      checkDetailsLink: 'Check Details button link',
      bCatDetailsLink: 'B-Cat Details button link',
      viewFeeStructureLink: 'View Fee Structure button link',
      exploreScholarshipsLink: 'Explore Scholarships button link',
    },
  },
  'admissions/b-category': { data: B_CATEGORY },
  'admissions/by-degree': {
    data: BY_DEGREE,
    labels: { 'programmes.degree': 'Degree (one tab per degree)', seatsWord: '"seats" (as in 60 seats)' },
  },
  'admissions/fees': { data: FEES, labels: { 'feeRows.degree': 'Degree (must match a fee card)' } },
  'admissions/counselling': {
    data: COUNSELLING,
    labels: { 'schedules.note': 'Note (replaces the standard note under the dates)', cutoffDownloadName: 'Cutoff PDF file name when downloaded' },
  },
  'admissions/policies': { data: POLICIES },
  'admissions/scholarships': { data: SCHOLARSHIPS },
  'admissions/support': {
    data: SUPPORT,
    labels: {
      resultWord: '"result for" (1 search result)',
      resultsWord: '"results for" (several search results)',
      'faqs.searchWords': 'Extra search words',
    },
  },
  'admissions/why-mlrit': { data: WHY_MLRIT },
  'academics/overview': { data: ACADEMICS_OVERVIEW },
};
