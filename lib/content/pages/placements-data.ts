import {
  BRANCH_CURRICULA,
  CERTIFICATIONS,
  DRIVES,
  PLACEMENTS_NAV,
  PLACEMENT_OVERVIEW,
  READINESS_MODULES,
  RECRUITERS,
} from '../../placements';

/** Contact card and section menu, shown on every /placements page. */
export const PLACEMENTS_SHARED = {
  contactName: 'Ravi Chandra.P',
  contactDesignation: 'Head-Placements & Industry Relations',
  mobileLabel: 'Mobile:',
  mobile: '98499 91299',
  dialNumber: '+919849991299',
  emailLabel: 'Email:',
  email: 'ravichandra@mlrinstitutions.ac.in',
  menu: PLACEMENTS_NAV,
};

export const PLACEMENTS_HERO = {
  eyebrow: 'Training & Placement Cell',
  headingLead: 'Where',
  headingItalic: 'careers',
  headingEnd: 'take flight.',
  introLead:
    'Twenty-one years. Thousands of alumni across Fortune-500 companies, global MNCs and high-growth startups. Every year, MLRIT places',
  introBold: '81%+ of its graduates',
  introTail: '— this is what makes it possible.',
  statWord: 'Highlight',
  stats: [
    { value: '81%', label: 'Placement Rate', sub: 'Consistently, every year' },
    { value: '621', label: 'Offers · Batch 2026', sub: 'From 37 companies' },
    { value: '₹58 LPA', label: 'Highest Package', sub: 'Palo Alto Networks · 2023' },
    { value: '7,000+', label: 'Alumni in MNCs', sub: 'Across the globe' },
  ],
  recruitersHeading: 'Recent Recruiters',
  recruiters: [
    'Microsoft', 'Amazon', 'ServiceNow', 'Palo Alto Networks', 'Boeing',
    'TCS', 'Infosys', 'Capgemini', 'Wipro', 'HCL Tech', 'Tata Technologies',
    'Virtusa', 'EPAM', 'Cognizant', 'Accenture',
  ],
  primaryButton: 'View Placement Statistics →',
  primaryButtonLink: '/placements/statistics',
  secondaryButton: 'Reach Placements Cell',
  secondaryButtonLink: '/placements/support',
};

export const PLACEMENTS_OVERVIEW = {
  sideNavLabel: 'Overview',
  headingLead: 'Where careers',
  dropCap: 'M',
  introText: PLACEMENT_OVERVIEW,
  metricWord: 'Metric',
  reasonsHeading: 'What sets our',
  reasonsIntro: 'Six qualities the T&P Cell has built into the college for over two decades.',
  reasonWord: 'Reason',
  reasons: [
    {
      heading: 'Industry-Ready Graduates',
      body: 'The T&P Cell runs a structured, year-round programme that takes students from fundamentals to placement-ready across aptitude, communication, technical depth, and domain expertise.',
    },
    {
      heading: 'Centres of Excellence',
      body: 'On-campus Centres of Excellence with Virtusa, EPAM Systems, HCL Tech, and Tata Technologies give students hands-on exposure to live industry projects before they graduate.',
    },
    {
      heading: 'Top-Tier Recruiters',
      body: 'Companies like Amazon, Boeing, ServiceNow, TCS, Infosys, Capgemini, and 200+ others recruit directly from MLRIT every year — spanning IT, product, consulting, and core engineering.',
    },
    {
      heading: 'Consistent Track Record',
      body: 'Six consecutive years of 500+ placement offers. MLRIT graduates are employed at Fortune 500 companies, global MNCs, and high-growth startups worldwide.',
    },
    {
      heading: 'Dedicated Infrastructure',
      body: 'A full placement block with 800+ networked systems, a 1,200-seat auditorium, GD rooms, and interview panels ensures large-scale drives run without friction.',
    },
    {
      heading: 'Holistic Development',
      body: 'Beyond academics, MLRIT invests in soft skills, leadership, and professional etiquette — qualities that distinguish our graduates in competitive hiring processes.',
    },
  ],
  exploreHeading: 'Six ways to know',
  exploreWord: 'Explore',
  exploreCards: [
    { label: 'Year-wise Statistics', desc: 'Six years of offers, top packages, and recruiter break-downs.', href: '/placements/statistics' },
    { label: 'Industry Readiness', desc: 'The training pipeline that turns first-years into placement-ready seniors.', href: '/placements/industry-readiness' },
    { label: 'Global Certifications', desc: 'AWS, Google, Microsoft, Cisco and NPTEL certifications embedded into the curriculum.', href: '/placements/global-certification' },
    { label: 'MoUs & Partnerships', desc: 'Formal industry engagements powering our Centres of Excellence.', href: '/placements/mous' },
    { label: 'Alumni Worldwide', desc: '7,000+ alumni across Fortune-500 firms and high-growth startups.', href: '/placements/alumni' },
    { label: 'Reach the T&P Cell', desc: 'Recruiter enquiries, campus drive requests and corporate connect.', href: '/placements/support' },
  ],
};

/** Copy around the year-wise table; its rows live in placements/track-record. */
export const PLACEMENTS_STATISTICS = {
  seasonsEyebrow: 'Year on Year',
  seasonsHeading: 'Placement',
  seasonsHeadingItalic: 'seasons.',
  seasonsIntro: 'Expand any year to view the full company breakdown.',
  yearColumn: 'Year',
  offersColumn: 'Job Offers',
  companiesColumn: 'Companies',
  highestColumn: 'Highest Package',
  companyColumn: 'Company',
  roleColumn: 'Role',
  packageColumn: 'Package',
  selectedColumn: 'Selected',
  provisionalBadge: 'provisional',
  topBadge: 'top',
  inProgressText: 'In progress',
};

export const PLACEMENTS_DRIVES = { photos: DRIVES };

export const PLACEMENTS_CERTIFICATION = {
  sideNavLabel: 'Global Certifications',
  certCards: CERTIFICATIONS,
  whyCards: [
    {
      title: 'Global Recognition',
      body: 'Certifications from SAP, ServiceNow, and other industry leaders are accepted and valued by employers worldwide.',
    },
    {
      title: 'Competitive Edge',
      body: 'Certified graduates enter the job market with verified domain credentials, standing out in competitive hiring processes.',
    },
    {
      title: 'Industry Alignment',
      body: 'Programmes are selected in partnership with our recruiting companies to match the skills they actively seek on campus.',
    },
  ],
};

export const PLACEMENTS_READINESS = {
  sideNavLabel: 'Industry Readiness',
  modules: READINESS_MODULES,
  branches: BRANCH_CURRICULA,
};

export const PLACEMENTS_MOUS = {
  sideNavLabel: 'MoUs & Partnerships',
  packagePrefix: 'Package ·',
};

export const PLACEMENTS_RECRUITERS = {
  eyebrow: 'Our Recruiters',
  heading: 'Top Hiring',
  headingItalic: 'Partners.',
  intro: 'Leading organisations across IT, product, consulting, and core engineering sectors recruit regularly from MLRIT.',
  names: RECRUITERS,
  mouEyebrow: 'Industry Partnerships',
  mouHeading: 'MoUs and',
  mouHeadingItalic: 'Centres of Excellence.',
  mouIntro:
    'Formal partnerships and Centres of Excellence with leading industry organisations — providing students with advanced domain training and direct placement pathways.',
  mouPackagePrefix: 'Pkg ·',
};

export const PLACEMENTS_SUPPORT = {
  sideNavLabel: 'Contact T&P',
  emailButtonLink: 'mailto:placements@mlrinstitutions.ac.in',
  callButtonLink: 'tel:+919849991299',
};
