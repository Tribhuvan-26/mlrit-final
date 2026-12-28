import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import * as D from './iqac-data';

const HEADER = {
  headerEyebrow: 'Page header — small label',
  headerTitle: 'Page header — title',
  headerItalic: 'Page header — title italic tail',
  headerDek: 'Page header — sub-headline',
};
const DOCUMENTS = { ...HEADER, 'documents.href': 'PDF link', openLabel: 'Link text on each card' };

/** New sections, keyed `page/section`. */
export const IQAC_SECTIONS = {
  'iqac/nav': auto('IQAC — Tabs on every IQAC page', '/iqac', D.NAV, { 'tabs.href': 'Link' }),
  'iqac/distinctiveness': auto('IQAC — Distinctiveness', '/iqac/distinctiveness', D.DISTINCTIVENESS, {
    ...HEADER,
    intro: 'Intro paragraphs (**text** is bold)',
    groups: 'Groups (**text** is bold in bullets)',
  }),
  'iqac/minutes': auto('IQAC — Minutes of meeting', '/iqac/minutes', D.MINUTES, DOCUMENTS),
  'iqac/policies': auto('IQAC — Policies', '/iqac/policies', D.POLICIES, DOCUMENTS),
  'about/financials': auto('About — Financial statements', '/financial-statements', D.FINANCIALS, DOCUMENTS),
  'about/disclosures': auto('About — Mandatory disclosures', '/mandatory-disclosures', D.DISCLOSURES, DOCUMENTS),
  'student-life/nss-reports': auto('Student life — NSS event reports', '/nss-event-reports', D.NSS_REPORTS, DOCUMENTS),
} as const satisfies Record<string, SectionConfig>;

const LINKS = { 'links.href': 'Link (blank shows the coming soon text)', comingSoon: 'Coming soon text' };

/** Content added to a section already declared in sections.ts. */
export const IQAC_EXTRA: Record<string, Extra> = {
  'iqac/overview': { data: D.OVERVIEW },
  'iqac/composition': {
    data: D.COMPOSITION,
    labels: {
      serialColumn: 'Column heading: serial number',
      nameColumn: 'Column heading: name',
      designationColumn: 'Column heading: designation',
      roleColumn: 'Column heading: role',
      members: 'Members (rows with the same group are listed together)',
    },
  },
  'iqac/best-practices': {
    data: D.BEST_PRACTICES,
    labels: { numberLabel: 'Label before each number', practiceCards: 'Best practices', 'practiceCards.body': 'Paragraphs' },
  },
  'iqac/reports': { data: D.REPORTS, labels: LINKS },
  'iqac/feedback': { data: D.FEEDBACK, labels: LINKS },
  'iqac/contact': { data: D.CONTACT },
  'iqac/aqar': {
    data: D.AQAR,
    labels: { cardLabel: 'Label under each year', helpText: 'Help note, before the email', helpCallText: 'Help note, before the phone' },
  },
  'iqac/functions': {
    data: D.FUNCTIONS_PAGE,
    labels: { methodologyName: 'Methodology name (bold)', navProcessFlow: 'Side menu: process flow' },
  },
  'iqac/objectives': {
    data: D.OBJECTIVES_PAGE,
    labels: { policyBody: 'Quality policy, first paragraph', navGoals: 'Side menu: strategic goals' },
  },
  'iqac/initiatives': { data: D.INITIATIVES_PAGE, labels: { navInitiatives: 'Side menu: major initiatives' } },
  'iqac/support': { data: D.SUPPORT, labels: { tollFreeNote: 'Note after a toll-free number', officeEmail: 'Address the email button writes to' } },
  'iqac/naac': { data: D.NAAC, labels: { headingAccent: 'Heading italic tail', navDocuments: 'Side menu: documents' } },
  'iqac/nba': {
    data: D.NBA,
    labels: {
      aboutAccent: 'About heading italic tail',
      facts: 'Fact cards',
      'facts.val': 'Value',
      'facts.sub': 'Label',
      programmesAccent: 'Accredited heading italic tail',
      dcpHeading: 'DCP heading',
      dcpAccent: 'DCP heading italic tail',
      dcpLede: 'DCP intro',
      dcpCycleLabel: 'Text before the cycle on DCP cards',
    },
  },
};
