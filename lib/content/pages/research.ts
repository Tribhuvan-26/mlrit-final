import { RESEARCH_PAGES } from '../../research';
import { auto, type Extra } from '../auto';
import { blockLabels, blocksToData } from '../info-blocks';
import type { SectionConfig } from '../sections';
import {
  ABOUT_RDC, DOWNLOAD_LABELS, RESEARCH_AREAS, RESEARCH_BROWSE, RESEARCH_COMMITTEES, RESEARCH_FACILITIES, RESEARCH_OVERVIEW,
  RESEARCH_SUPPORT, RESEARCH_TABS,
} from './research-data';

const HEADING = { eyebrow: 'Small heading', titleLead: 'Heading', titleAccent: 'Heading, italic part' };

const subPage = (label: string, slug: string): SectionConfig => {
  const { blocks } = RESEARCH_PAGES[slug];
  return auto(`Research — ${label}`, `/research/${slug}`, blocksToData(blocks), blockLabels(blocks));
};

/** Labels of the parts of the overview page: `projectsTitle` -> "Sponsored projects: heading". */
const overviewLabels = Object.fromEntries(
  Object.entries({
    projects: 'Sponsored projects', centres: 'Research centres', policies: 'Policies', publications: 'Publications', contact: 'Contact',
  }).flatMap(([key, part]) => [
    [`${key}Eyebrow`, `${part}: small heading`],
    [`${key}Title`, `${part}: heading`],
    [`${key}Accent`, `${part}: heading, italic part`],
    [`${key}Intro`, `${part}: intro`],
    [`${key}Button`, `${part}: button text`],
    [`${key}Link`, `${part}: button link`],
  ]),
);

/** New sections, keyed `page/section`. */
export const RESEARCH_SECTIONS = {
  'research/quick-nav': auto('Research — Menu tabs', '/research', RESEARCH_TABS, { 'tabs.href': 'Link' }),
  'research/overview': auto('Research — Overview', '/research', RESEARCH_OVERVIEW, {
    ...overviewLabels,
    projectsStats: 'Sponsored projects: numbers',
    partnersHeading: 'Funding partners: heading',
    partners: 'Funding partners',
    centres: 'Research centres',
    policies: 'Policies',
    publicationYears: 'Publications per year',
    patentsButton: 'Patents: button text',
    patentsLink: 'Patents: button link',
    contactRole: 'Contact: role',
    contactName: 'Contact: name',
    contactInstitute: 'Contact: institute',
    officeAddress: 'Office address, one line per row',
  }),
  'research/about-rdc': auto('Research — About R&D Cell', '/research/about-rdc', ABOUT_RDC, { ...HEADING, quoteBy: 'Who said the quote', stats: 'Numbers' }),
  'research/areas': auto('Research — Research areas', '/research/areas', RESEARCH_AREAS, HEADING),
  'research/committees': auto('Research — Committees', '/research/committees', RESEARCH_COMMITTEES, { ...HEADING, 'committees.code': 'Short name' }),
  'research/facilities': auto('Research — Facilities', '/research/facilities', RESEARCH_FACILITIES, HEADING),
  'research/centers': subPage('Research centres', 'centers'),
  'research/sponsored-projects': subPage('Sponsored projects', 'sponsored-projects'),
  'research/scholars': subPage('Research scholars', 'scholars'),
  'research/doctoral-faculty': subPage('Doctoral faculty', 'doctoral-faculty'),
  'research/ipfc': subPage('IPFC centre', 'ipfc'),
  'research/publications': subPage('Publications', 'publications'),
  'research/patents': subPage('Patents', 'patents'),
  'research/consultancy': subPage('Consultancy', 'consultancy'),
  'research/entrepreneurship': subPage('Entrepreneurship', 'entrepreneurship'),
  'research/policies': subPage('Policies and forms', 'policies'),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const RESEARCH_EXTRA: Record<string, Extra> = {
  'research/downloads': {
    data: DOWNLOAD_LABELS,
    labels: { downloadLabel: 'Link text for a document with a file', requestLabel: 'Link text for a document without a file' },
  },
  'research/support': {
    data: RESEARCH_SUPPORT,
    labels: {
      contacts: 'Contact cards',
      'contacts.phone': 'Phone (leave empty to show “To be updated”)',
      officeEmail: 'Office location: email address of the button',
      navLabel: 'Side menu label',
    },
  },
  'site/research-profile': {
    data: RESEARCH_BROWSE,
    labels: { browseLead: 'Heading, before the italic part', browseLinks: 'Links to other research pages', 'browseLinks.href': 'Link' },
  },
};
