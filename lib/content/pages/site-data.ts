import { CLUB_THEMES } from '../../club-themes';
import { NAV_PRIMARY, NAV_RIGHT } from '../../nav';

/** Copy and photo for each menu's desktop panel. */
const MENU_PANELS: Record<string, { blurb: string; image: string; caption: string }> = {
  About: {
    blurb: 'Two decades of engineering education in Dundigal, Hyderabad — our story, vision and the people who lead it.',
    image: '/images/campus/campus-building-front.png',
    caption: 'Our campus, Dundigal',
  },
  Admissions: {
    blurb: 'Counselling, fees, scholarships and the support to get you through every step of joining MLRIT.',
    image: '/images/campus/entrance.png',
    caption: 'Your first day starts here',
  },
  'Life at MLR': {
    blurb: 'Clubs, sport, hostels and the everyday moments that make twenty acres feel like home.',
    image: '/images/campus/campus-life-collage.png',
    caption: 'Life beyond the classroom',
  },
  Academics: {
    blurb: 'Undergraduate and postgraduate programmes shaped with industry and taught by practitioners.',
    image: '/images/campus/conference-room.png',
    caption: 'Where learning happens',
  },
  Research: {
    blurb: 'Centres, sponsored projects, patents and publications — research that leaves the lab.',
    image: '/images/campus/SBS_1131.JPG',
    caption: 'Research at MLRIT',
  },
  IQAC: {
    blurb: 'How we measure, review and keep raising the quality of everything we teach.',
    image: '/images/campus/directors-office.png',
    caption: 'Quality, assured',
  },
  Examinations: {
    blurb: 'Circulars, timetables, results and certificates from the Office of the Controller of Examinations.',
    image: '/images/campus/campus-aerial.png',
    caption: 'Office of the COE',
  },
  Placements: {
    blurb: 'Recruiters, records and the training that turns graduates into hires.',
    image: '/images/campus/graduation.png',
    caption: 'From campus to career',
  },
};

/** lib/nav.ts stays the source of the bundled menu; the search index reads it too. */
export const SITE_MENU = {
  menus: NAV_PRIMARY.map((item) => ({ label: item.label, href: item.href ?? '', ...MENU_PANELS[item.label] })),
  links: NAV_PRIMARY.flatMap((item) =>
    (item.cols ?? []).flatMap((col) =>
      col.links.map((link) => ({
        menu: item.label,
        column: col.heading,
        label: link.label,
        href: link.href,
        external: link.external ?? false,
      })),
    ),
  ),
  logo: '/legacy/mlrit-logo-main.png',
  instituteName: 'MLR Institute of Technology',
  contactLabel: 'Contact',
  contactHref: '/admissions/support',
  contactLabelMobile: 'Contact the Institute',
  chroniclesLabel: NAV_RIGHT.label,
  chroniclesHref: NAV_RIGHT.href ?? '/chronicles',
  chroniclesBadge: 'New',
  exploreLabel: 'Explore',
  photoTag: 'MLRIT',
  mobileTitle: 'Menu',
  clubLabel: 'Club',
  clubs: CLUB_THEMES.map(({ slug, name, logo, initials }) => ({ slug, name, logo: logo ?? '', initials })),
  quickNavTitle: 'Quick Nav',
};

export const SITE_FOOTER = {
  usefulTitle: 'Useful Links',
  usefulLinks: [
    { group: 'Accreditation & Rankings', label: 'AICTE Approvals', href: '/old/aicte-approvals', external: false },
    { group: 'Accreditation & Rankings', label: 'NIRF Rankings', href: '/old/nirf-ranked-institution', external: false },
    { group: 'Accreditation & Rankings', label: 'NAAC SSR', href: 'https://naac.mlrit.ac.in/', external: true },
    { group: 'Accreditation & Rankings', label: 'NBA — DCP', href: '/iqac/nba', external: false },
    { group: 'Accreditation & Rankings', label: 'AQAR Reports', href: '/iqac/aqar', external: false },
    { group: 'Accreditation & Rankings', label: 'Rankings & Awards', href: '/about/rankings-awards', external: false },
    { group: 'Accreditation & Rankings', label: 'Mandatory Disclosures', href: '/old/mandatory-disclosures', external: false },
    { group: 'Governance & Policies', label: 'UGC Undertaking', href: 'https://files.mlrit.ac.in/uploads/UGC-2f_12b.pdf', external: true },
    { group: 'Governance & Policies', label: 'Service Rules', href: 'https://files.mlrit.ac.in/uploads/gen/govern/Recruitment-policy-service%20rules.pdf', external: true },
    { group: 'Governance & Policies', label: 'Financial Statements', href: '/old/financial-statements', external: false },
    { group: 'Governance & Policies', label: 'DPR', href: 'https://files.mlrit.ac.in/university/DPR.pdf', external: true },
    { group: 'Governance & Policies', label: 'Admission Policies', href: '/admissions/policies', external: false },
    { group: 'Governance & Policies', label: 'OBE Portal', href: 'https://103.15.62.235/ioncudos_mlrit_tier1/', external: true },
    { group: 'Governance & Policies', label: 'Examination Policy', href: '/examinations/exam-policy.pdf', external: true },
    { group: 'Committees & Cells', label: 'Anti-Ragging Committee', href: 'https://files.mlrit.ac.in/uploads/Committees/Anti-Ragging_Disciplinary_Committee.pdf', external: true },
    { group: 'Committees & Cells', label: 'SC-ST Committee', href: 'https://files.mlrit.ac.in/uploads/Committees/SC-ST_Committee.pdf', external: true },
    { group: 'Committees & Cells', label: 'ICC', href: 'https://files.mlrit.ac.in/ICC_Committee.pdf', external: true },
    { group: 'Committees & Cells', label: 'Women Empowerment Cell', href: "https://files.mlrit.ac.in/uploads/Committees/Women's_Empowerment_Cell.pdf", external: true },
    { group: 'Committees & Cells', label: 'Student Counsellor Committee', href: 'https://files.mlrit.ac.in/uploads/Committees/Student_Counsellor.pdf', external: true },
    { group: 'Committees & Cells', label: 'IIC', href: 'https://files.mlrit.ac.in/uploads/Committees/Institution_Industry_Cell.pdf', external: true },
    { group: 'Committees & Cells', label: 'RTI Committee', href: 'https://files.mlrit.ac.in/uploads/Committees/RTI_Committee.pdf', external: true },
    { group: 'Committees & Cells', label: 'Grievance Portal', href: 'https://mlrit.edugrievance.com/', external: true },
    { group: 'Student Resources', label: 'Scholarships', href: '/admissions/scholarships', external: false },
    { group: 'Student Resources', label: 'Admissions FAQ', href: '/admissions/support', external: false },
    { group: 'Student Resources', label: 'Fee Structure', href: '/admissions/fees', external: false },
    { group: 'Student Resources', label: 'Transport Fee Payment', href: 'https://formbuilder.ccavenue.com/live/kotak-mahindra/kmr-educational-society', external: true },
    { group: 'Student Resources', label: 'Sports', href: '/campus/sports', external: false },
    { group: 'Student Resources', label: 'Student Clubs', href: '/campus/clubs', external: false },
    { group: 'Student Resources', label: 'NSS Event Reports', href: '/old/nss-event-reports', external: false },
    { group: 'Student Resources', label: 'Virtual Tour', href: '/student-life/discover-mlr', external: false },
    { group: 'Student Resources', label: 'LMS', href: 'https://lms.mlrit.ac.in/', external: true },
    { group: 'Student Resources', label: 'CampusHub', href: 'https://campushub.mlrit.ac.in/', external: true },
  ],
  backToTop: 'Back to top',
  cookiesLabel: 'Cookie policy',
  cookiesHref: '/cookies',
};

export const SITE_SIDE_BUTTONS = {
  brochureLabel: 'Brochure',
  brochureFileName: 'MLRIT-Brochure-2026.pdf',
  resourcesLabel: 'Resources',
  popupTitle: 'Student Corner',
  popupNote: 'Quick access to portals',
  links: [
    { label: 'CampusHub', href: 'https://campushub.mlrit.ac.in/', external: true },
    { label: 'LMS', href: 'https://lms.mlrit.ac.in/', external: true },
    { label: 'Exam Portal', href: 'https://exams.mlrinstitutions.ac.in/', external: true },
    { label: 'Transport Fee Payment', href: 'https://formbuilder.ccavenue.com/live/kotak-mahindra/kmr-educational-society', external: true },
    { label: 'Syllabus & PYQs', href: '', external: false },
    { label: 'Calendar', href: '/examinations#calendars', external: false },
  ],
  subPopupTitle: 'Syllabus & PYQs',
  subPopupLinks: [
    { label: 'Syllabus Explorer', note: 'Browse by department', href: '/examinations/syllabus' },
    { label: 'Previous Papers', note: 'PYQs — all years', href: '/examinations/pyqs' },
  ],
};

export const SITE_CHATBOT = {
  name: 'MLRIT Assistant',
  tagline: 'Your Digital Campus Assistant',
  emblem: '/assets/mlrit-emblem.png',
  greeting: "I'm **MLRIT Assistant**. How can I help you?",
  questions: [
    'How do I apply for admission?',
    'What are the eligibility criteria for admission?',
    'Tell me about placements.',
    'Tell me about academics.',
    'What departments are available?',
  ],
  placeholder: 'Ask about MLRIT…',
  disclaimer: 'MLRIT Assistant may occasionally make mistakes',
  shortcutLead: 'Press',
  shortcutTail: 'to toggle',
  unavailable: 'MLRIT Assistant is currently unavailable. Please try again shortly.',
  retryLabel: 'Retry',
  newMessageLabel: 'New message',
  quickLinks: [
    { topic: 'departments', label: 'Undergraduate Departments', href: '/departments/ug' },
    { topic: 'departments', label: 'Postgraduate Departments', href: '/departments/pg' },
    { topic: 'location', label: '🗺️ View on Google Maps', href: 'https://maps.app.goo.gl/UJSbCCDzhnMJ82Vd8' },
    { topic: 'location', label: 'Contact MLRIT', href: '/contact' },
    { topic: 'admissions', label: 'Open Admissions', href: '/admissions' },
    { topic: 'admissions', label: 'Download Brochure', href: '' },
    { topic: 'admissions', label: 'Contact Admissions', href: '/admissions/support' },
    { topic: 'academics', label: 'Academic Calendar', href: '/examinations#calendars' },
    { topic: 'academics', label: 'Regulations', href: '/examinations/regulations' },
    { topic: 'placements', label: 'Placement Cell', href: '/placements/overview' },
    { topic: 'placements', label: 'Placement Statistics', href: '/placements/statistics' },
    { topic: 'chronicles', label: 'View Chronicles', href: '/chronicles' },
  ],
  pageButtons: [
    { topic: 'admissions', label: 'Open Admissions' },
    { topic: 'placements', label: 'View Placements' },
    { topic: 'academics', label: 'View Academics' },
    { topic: 'examinations', label: 'View Examinations' },
    { topic: 'contact', label: 'Contact MLRIT' },
    { topic: 'research', label: 'View Research' },
    { topic: 'chronicles', label: 'View Chronicles' },
    { topic: 'faculty', label: 'View Faculty Profile' },
    { topic: 'departments', label: 'View Departments' },
  ],
  viewPrefix: 'View',
  viewPage: 'View Page',
  viewDepartment: 'View Department',
  viewFaculty: 'View Faculty Profile',
  facultyLabel: 'Faculty',
  labsLabel: 'Laboratories',
};

export const SITE_SEARCH = {
  placeholder: 'Search pages, departments, news…',
  filterAll: 'All',
  filterPages: 'Pages',
  filterDepartments: 'Depts',
  filterFaculty: 'Faculty',
  filterLabs: 'Labs',
  filterNews: 'News',
  resultSingular: 'result',
  resultPlural: 'results',
  emptyTitle: 'No results found',
  emptyText: 'No matches for',
  suggestionsTitle: 'Try searching for',
  suggestions: ['Admissions', 'Departments', 'Placements', 'Faculty'],
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'Admissions', href: '/admissions' },
    { label: 'Placements', href: '/placements' },
    { label: 'Academics', href: '/academics' },
    { label: 'MLRIT Chronicles', href: '/chronicles' },
  ],
  tipLead: 'Use',
  tipNavigate: 'to navigate,',
  tipOpen: 'to open,',
  tipClose: 'to close',
};

export const SITE_NOT_FOUND = {
  code: '404',
  title: 'Page not found',
  message: "The page you're looking for doesn't exist or has been moved.",
  buttonLabel: 'Go home',
  buttonHref: '/',
};

export const SITE_COOKIES = {
  durationLabel: 'Lasts:',
  kindLabel: 'Type:',
};
