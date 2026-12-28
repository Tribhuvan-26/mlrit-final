import {
  IQAC_BEST_PRACTICES,
  IQAC_COMPOSITION,
  IQAC_COMPOSITION_INTRO,
  IQAC_CONTACT,
  IQAC_DISTINCTIVENESS,
  IQAC_FEEDBACK_LINKS,
  IQAC_FUNCTIONS,
  IQAC_MISSION,
  IQAC_OVERVIEW,
  IQAC_QUALITY_POLICY,
  IQAC_REPORTS,
} from '../../iqac-content';
import { DEFAULT_BROCHURE } from '../documents-shared';

// ── Content added to sections declared in sections.ts ───────────────────────

export const OVERVIEW = {
  overviewHeading: 'Overview',
  overviewBody: IQAC_OVERVIEW,
  missionPoints: IQAC_MISSION,
  qualityPolicyHeading: 'Quality Policy',
  qualityPolicyBody: IQAC_QUALITY_POLICY,
  functionsHeading: 'Functions',
  functions: IQAC_FUNCTIONS,
};

export const COMPOSITION = {
  heading: 'IQAC Composition',
  intro: IQAC_COMPOSITION_INTRO,
  serialColumn: 'S.No',
  nameColumn: 'Name',
  designationColumn: 'Designation',
  roleColumn: 'Role in IQAC',
  members: IQAC_COMPOSITION.flatMap((g) => g.rows.map((r) => ({ group: g.heading, ...r }))),
};

export const BEST_PRACTICES = {
  heading: 'Best Practices',
  numberLabel: 'Best Practice',
  practiceCards: IQAC_BEST_PRACTICES,
};

export const REPORTS = {
  heading: 'Reports',
  links: IQAC_REPORTS,
  comingSoon: 'Coming soon',
};

export const FEEDBACK = {
  heading: 'Feedback & SSS',
  links: IQAC_FEEDBACK_LINKS,
  comingSoon: 'Coming soon',
};

export const CONTACT = {
  heading: 'Contact Us',
  personName: IQAC_CONTACT.name,
  designation: IQAC_CONTACT.designation,
  phoneLabel: 'Phone Number',
  phone: IQAC_CONTACT.phone,
  emailLabel: 'E Mail',
  email: IQAC_CONTACT.email,
};

export const AQAR = {
  cardLabel: 'AQAR',
  helpText: 'For reports not available for download, please contact the IQAC office at',
  helpCallText: 'or call',
  helpPhone: '+91 96522 26061',
};

export const FUNCTIONS_PAGE = {
  methodologyName: 'Plan–Do–Check–Act (PDCA)',
  navProcessFlow: 'Process Flow',
};

export const OBJECTIVES_PAGE = {
  policyBody:
    'MLR Institute of Technology (Autonomous) is committed to providing quality technical education by fostering an environment of academic excellence, innovation, research, ethical values, inclusiveness, and continuous improvement. The Internal Quality Assurance Cell (IQAC) serves as the institutional catalyst in implementing and sustaining quality assurance systems that align with national standards and global best practices.',
  navGoals: 'Strategic Goals',
};

export const INITIATIVES_PAGE = {
  navInitiatives: 'Major Initiatives',
};

export const SUPPORT = {
  tollFreeNote: '(Toll Free)',
  officeEmail: 'iqac@mlrinstitutions.ac.in',
};

export const NAAC = {
  headingAccent: 'snapshot',
  navDocuments: 'Documents',
  documents: [
    'SSR — Self Study Report',
    'Peer Team Report',
    'IIQA — Institutional Information',
    'DVV Clarifications',
    'AQAR 2023-24',
    'NAAC Certificate',
  ],
};

export const NBA = {
  aboutAccent: 'NBA',
  aboutBody1:
    'The National Board of Accreditation (NBA) is an autonomous body that evaluates the quality of technical programmes in India. NBA accreditation signifies that a programme meets the defined standards of quality in terms of curriculum, infrastructure, faculty, and outcomes.',
  aboutBody2:
    "MLRIT holds NBA accreditation for multiple engineering programmes under the Tier-1 framework — affirming the institution's commitment to outcome-based education (OBE) and continuous quality improvement.",
  facts: [
    { val: '6', sub: 'Accredited Programmes' },
    { val: 'Tier-I', sub: 'NBA Framework' },
    { val: 'OBE', sub: 'Outcome Based Edu.' },
    { val: '2025', sub: 'Current Cycle End' },
  ],
  programmesAccent: 'programmes',
  dcpHeading: 'DCP',
  dcpAccent: 'Reports',
  dcpLede: 'Departmental Compliance Profile (DCP) documents for each NBA-accredited programme at MLRIT.',
  dcpCycleLabel: 'DCP —',
};

// ── New sections ────────────────────────────────────────────────────────────

/** AQAR and NBA are reached from Reports and have no tab of their own. */
export const NAV = {
  tabs: [
    { label: 'Overview', href: '/iqac' },
    { label: 'IQAC Composition', href: '/iqac/composition' },
    { label: 'Best Practices', href: '/iqac/best-practices' },
    { label: 'Distinctiveness', href: '/iqac/distinctiveness' },
    { label: 'Reports', href: '/iqac/reports' },
    { label: 'Feedback & SSS', href: '/iqac/feedback' },
    { label: 'Contact Us', href: '/iqac/contact' },
  ],
};

export const DISTINCTIVENESS = {
  headerEyebrow: 'IQAC',
  headerTitle: 'Distinctiveness',
  headerItalic: '',
  headerDek: 'What sets MLR Institute of Technology apart in how it educates and serves.',
  heading: IQAC_DISTINCTIVENESS.title,
  intro: IQAC_DISTINCTIVENESS.intro,
  groups: IQAC_DISTINCTIVENESS.groups,
};

// Source: mlrit.ac.in/iqac-mom/ (redirects to /iqac/iqac-mom/ on the legacy
// site). Recent years live on files.mlrit.ac.in; older years on the legacy
// uploads folder.
export const MINUTES = {
  headerEyebrow: 'IQAC',
  headerTitle: 'IQAC MoM',
  headerItalic: '',
  headerDek: 'Minutes of Internal Quality Assurance Cell meetings, published academic year-wise.',
  heading: 'Minutes of Meeting',
  intro: 'Download the minutes of each IQAC meeting by academic year.',
  documents: [
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2025-2026', href: 'https://files.mlrit.ac.in/iqac/IQAC_MOM_2025-26.pdf' },
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2024-2025', href: 'https://files.mlrit.ac.in/iqac/IQAC_MOM_2024-25.pdf' },
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2023-2024', href: 'https://files.mlrit.ac.in/iqac/IQAC_MOM_2023-24.pdf' },
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2022-2023', href: 'https://files.mlrit.ac.in/Iqac/IQAC-2022.pdf' },
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2017-2018', href: 'https://mlrit.ac.in/wp-content/uploads/iqac/17-18-IQAC.pdf' },
    { tag: 'Governance', label: 'IQAC MoM A.Y. 2016-2017', href: 'https://mlrit.ac.in/wp-content/uploads/iqac/16-17-IQAC.pdf' },
  ],
  openLabel: 'Open →',
};

// Source: mlrit.ac.in/iqac/policies/ — PDFs on files.mlrit.ac.in.
export const POLICIES = {
  headerEyebrow: 'IQAC',
  headerTitle: 'Policies',
  headerItalic: '',
  headerDek: 'Institutional policies governing admission, examination, research, intellectual property, consultancy and student welfare.',
  heading: 'Policy Documents',
  intro: 'Download institutional policy documents by area.',
  documents: [
    { tag: 'Policy', label: 'Admission Policy', href: 'https://files.mlrit.ac.in/iqac/Admission-Policy.pdf' },
    { tag: 'Policy', label: 'Consultancy Policy', href: 'https://files.mlrit.ac.in/uploads/Committees/CONSULTANCY_POLICY.pdf' },
    { tag: 'Policy', label: 'Examination Policy', href: 'https://files.mlrit.ac.in/iqac/Examination-Policy.pdf' },
    { tag: 'Policy', label: 'IT Policy and SOP', href: 'https://files.mlrit.ac.in/iqac/IT-Policy-and-SOP.pdf' },
    { tag: 'Policy', label: 'Recruitment Policy & Service Rules', href: 'https://files.mlrit.ac.in/iqac/Recruitment-policy-and-service-rules.pdf' },
    { tag: 'Policy', label: 'Student Welfare Policy', href: 'https://files.mlrit.ac.in/iqac/Student-Welfare-Policy.pdf' },
    { tag: 'Policy', label: 'TLC Policy', href: 'https://files.mlrit.ac.in/iqac/TLC-Policy.pdf' },
    { tag: 'Policy', label: 'Mentor Policy', href: 'https://files.mlrit.ac.in/iqac/MLRIT_MENTOR_POLICY.pdf' },
    { tag: 'Policy', label: 'ESQP Policy', href: 'https://files.mlrit.ac.in/iqac/MLRIT_ESQP_POLICY.pdf' },
    { tag: 'Policy', label: 'ITEAM Policy', href: 'https://files.mlrit.ac.in/iqac/MLRIT_ITEAM_POLICY.pdf' },
    { tag: 'Policy', label: 'PBAS Policy', href: 'https://files.mlrit.ac.in/iqac/PBAS_POLICY_FINAL.pdf' },
    { tag: 'SOP', label: 'Feedback SOP', href: 'https://files.mlrit.ac.in/iqac/SOP_Feedback_03.pdf' },
  ],
  openLabel: 'Open →',
};

// Source: mlrit.ac.in/financial-statements/ — PDFs on files.mlrit.ac.in.
export const FINANCIALS = {
  headerEyebrow: 'Governance',
  headerTitle: 'Financial Statements',
  headerItalic: '',
  headerDek: 'Audited financial statements of the institution, published year-wise.',
  heading: 'Statements',
  intro: 'Year-wise financial statements hosted on the institutional file server.',
  documents: [
    { tag: 'Statement', label: 'F.Y 2023-24', href: 'https://files.mlrit.ac.in/uploads/Committees/FY_2023-24.pdf' },
    { tag: 'Statement', label: 'F.Y 2022-23', href: 'https://files.mlrit.ac.in/uploads/FY_2022-23.pdf' },
    { tag: 'Statement', label: 'F.Y 2021-22', href: 'https://files.mlrit.ac.in/uploads/FY_2021-22.pdf' },
  ],
  openLabel: 'Open →',
};

// Source: mlrit.ac.in/mandatory-disclosures/ — PDFs hosted on files.mlrit.ac.in.
export const DISCLOSURES = {
  headerEyebrow: 'Governance',
  headerTitle: 'Mandatory Disclosures',
  headerItalic: '',
  headerDek: 'AICTE mandatory disclosure documents and institutional publications, published year-wise.',
  heading: 'Disclosure Documents',
  intro: 'Official disclosure filings hosted on the institutional file server.',
  documents: [
    { tag: 'Disclosure', label: 'Mandatory Disclosure 2025-26', href: 'https://files.mlrit.ac.in/uploads/AICTE_Mandatory_Disclosure-2025-26_FINAL.pdf' },
    { tag: 'Disclosure', label: 'Mandatory Disclosure 2024-25', href: 'https://files.mlrit.ac.in/uploads/2024-25.pdf' },
    { tag: 'Disclosure', label: 'Mandatory Disclosure 2023-24', href: 'https://files.mlrit.ac.in/uploads/2023-24.pdf' },
    { tag: 'Disclosure', label: 'Mandatory Disclosure 2022-23', href: 'https://files.mlrit.ac.in/uploads/AICTEMandatoryDisclosure-2022-23.pdf' },
    { tag: 'Brochure', label: 'Institutional Brochure 2026', href: DEFAULT_BROCHURE },
  ],
  openLabel: 'Open →',
};

// Source: mlrit.ac.in/nss-event-reports/ — PDFs on files.mlrit.ac.in.
export const NSS_REPORTS = {
  headerEyebrow: 'Student Life',
  headerTitle: 'NSS Event Reports',
  headerItalic: '',
  headerDek: 'Annual reports and event reports from the National Service Scheme cell at MLRIT.',
  heading: 'Reports',
  intro: 'NSS reports hosted on the institutional file server.',
  documents: [
    { tag: 'Annual Report', label: 'NSS Annual Report 2025-26', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NSS_Annual_Report_2025-2026.pdf' },
    { tag: 'Annual Report', label: 'NSS Annual Report 2024-25', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NSS_Annual_Report_2024-2025.pdf' },
    { tag: 'Annual Report', label: 'NSS Annual Report 2023-24', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NSS_Annual_Report_2023-2024.pdf' },
    { tag: 'Annual Report', label: 'NSS Annual Report 2022-23', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NSS_Annual_Report_2022-2022.pdf' },
    { tag: 'Annual Report', label: 'NSS Annual Report 2021-22', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NSS_Annual_Report_2021-2022.pdf' },
    { tag: 'Event Report', label: 'NAC Camp Report', href: 'https://files.mlrit.ac.in/uploads/NSS_Reports/NAC_CAMP_REPORT.pdf' },
  ],
  openLabel: 'Open →',
};
