import { INFO_PAGES } from '../../info-pages';
import { auto, type Extra } from '../auto';
import { blockLabels, blocksToData } from '../info-blocks';
import type { SectionConfig } from '../sections';

const infoPage = (label: string, slug: string): SectionConfig => {
  const { blocks } = INFO_PAGES[slug];
  return auto(label, `/${slug}`, blocksToData(blocks), blockLabels(blocks));
};

/** New sections, keyed `page/section`. Body of the pages rendered by InfoPageRenderer; headers are in info/pages. */
export const INFO_SECTIONS = {
  'about/messages-principal': infoPage('About — Principal message', 'about/messages/principal'),
  'about/messages-dean': infoPage('About — Director message', 'about/messages/dean'),
  'admissions/how-to-apply': infoPage('Admissions — How to apply', 'admissions/how-to-apply'),
  'admissions/eligibility': infoPage('Admissions — Eligibility', 'admissions/eligibility'),
  'admissions/fee-structure': infoPage('Admissions — Fee structure', 'admissions/fee-structure'),
  'campus/hostels': infoPage('Campus — Hostels', 'campus/hostels'),
  'campus/sports': infoPage('Campus — Sports', 'campus/sports'),
  'campus/cafeteria': infoPage('Campus — Cafeteria', 'campus/cafeteria'),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const INFO_EXTRA: Record<string, Extra> = {};
