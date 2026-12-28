import { DEPARTMENTS } from '../../departments';
import { DEPT_DATA, type DeptData, type MouEntry } from '../../dept-data';

/** One row per item of every department's list, tagged with the department it belongs to. */
const flat = <T, R>(pick: (data: DeptData) => readonly T[] | undefined, row: (item: T, index: number) => R) =>
  DEPARTMENTS.flatMap(({ slug }) => (pick(DEPT_DATA[slug]) ?? []).map((item, i) => ({ dept: slug, ...row(item, i) })));

type ProfileRow = {
  dept: string; code: string; name: string; shortName: string; degree: string; duration: string; level: string;
  tagline: string; introduction: string; vision: string; mission: string[]; teachingMethodology: string; history: string;
  hodName: string; hodTitle: string; hodMessage: string; hod2Message?: string;
  publicationsNote?: string; placementNote?: string; internshipNote?: string; mouNote?: string;
};

export const DEPT_PROFILE = {
  departments: /*#__PURE__*/ DEPARTMENTS.map((d): ProfileRow => {
    const data = DEPT_DATA[d.slug];
    return {
      dept: d.slug,
      code: d.code,
      name: d.name,
      shortName: d.short,
      degree: d.degree,
      duration: d.duration,
      level: d.level.toUpperCase(),
      tagline: d.tagline,
      introduction: data.introduction,
      vision: data.vision,
      mission: data.mission,
      teachingMethodology: data.teachingMethodology,
      history: data.history,
      hodName: d.hod.name,
      hodTitle: d.hod.title,
      hodMessage: data.hodMessage,
      ...(data.hod2Message && { hod2Message: data.hod2Message }),
      ...(data.publicationsNote && { publicationsNote: data.publicationsNote }),
      ...(data.placementNote && { placementNote: data.placementNote }),
      ...(data.internNote && { internshipNote: data.internNote }),
      ...(data.mouNote && { mouNote: data.mouNote }),
    };
  }),
};

export const DEPT_REELS = {
  reels: /*#__PURE__*/ DEPARTMENTS.flatMap((d) => (d.reels ?? []).map((r) => ({ dept: d.slug, ...r }))),
};

export const DEPT_OBJECTIVES = {
  peos: /*#__PURE__*/ flat((d) => d.peos, (p) => ({ code: p.id, text: p.text })),
};

export const DEPT_LABS = {
  labs: /*#__PURE__*/ flat((d) => d.labs, (l) => ({ name: l.name, desc: l.desc })),
};

export const DEPT_INTAKE = {
  intake: /*#__PURE__*/ flat((d) => d.intakeGrowth, (y) => ({ year: y.year, students: y.students })),
};

export const DEPT_ACHIEVEMENTS = {
  achievements: /*#__PURE__*/ flat((d) => d.studentAchievements, (a) => ({ title: a.title, desc: a.desc })),
  rollOfHonour: /*#__PURE__*/ flat((d) => d.rollOfHonour, (h) => ({ year: h.year, name: h.name, achievement: h.achievement, score: h.score })),
};

export const DEPT_PUBLICATIONS = {
  publications: /*#__PURE__*/ flat((d) => d.publications, (p) => ({ title: p.title, authors: p.authors, journal: p.journal, year: p.year })),
};

export const DEPT_PLACEMENTS = {
  placementStats: /*#__PURE__*/ flat((d) => d.placementStats, (s) => ({ value: s.value, label: s.label })),
  internshipStats: /*#__PURE__*/ flat((d) => d.internStats, (s) => ({ value: s.value, label: s.label })),
  internships: /*#__PURE__*/ flat((d) => d.internships, (i) => ({ company: i.company, type: i.type, students: i.students, year: i.year })),
  internshipPoints: /*#__PURE__*/ flat((d) => d.internList, (text) => ({ text })),
};

const BRAND_LOGOS: readonly [RegExp, string][] = [
  [/^boeing/i, '/images/brands/boeing.svg'],
  [/^cyient/i, '/images/brands/cyient.svg'],
  [/^epam/i, '/images/brands/epam.svg'],
];
const withLogo = ({ name, domain, logo = BRAND_LOGOS.find(([re]) => re.test(name))?.[1] }: MouEntry): MouEntry => ({
  name,
  domain,
  ...(logo && { logo }),
});

export const DEPT_MOUS = {
  mous: /*#__PURE__*/ flat((d) => d.mous, withLogo),
};

const DEFAULT_COMMITTEES: NonNullable<DeptData['committees']> = [
  { name: 'Departmental Advisory Committee (DAC)' },
  { name: 'Programme Advisory Committee (PAC)' },
  { name: 'Domain Experts' },
];

export const DEPT_COMMITTEES = {
  committees: /*#__PURE__*/ flat((d) => d.committees ?? DEFAULT_COMMITTEES, (c, i) => ({
    tag: i === 0 ? 'DAC' : i === 1 ? 'PAC' : 'EXPERTS',
    name: c.name,
    members: c.members ?? [],
  })),
};

export const DEPT_SUBJECTS = {
  subjects: /*#__PURE__*/ flat((d) => Object.entries(d.facultySubjects ?? {}), ([faculty, subject]) => ({ faculty, subject })),
};

export const DEPT_LABELS = {
  backLabel: '← Academics',
  backLink: '/academics/undergraduate',
  heroEyebrow: 'Department ·',
  degreeLabel: 'Degree',
  durationLabel: 'Duration',
  levelLabel: 'Level',
  admissionsButton: 'Admissions',
  admissionsLink: '/admissions/overview',
  programmeButton: 'Read the programme',
  programmeLink: '#overview',
  reelCaption: 'In their words',
  reelButton: 'Watch reel',
  reelClose: 'Close',
  reelTitle: 'Watch on Instagram',
  reelHint: 'Tap to open reel ↗',

  tabOverview: 'Overview',
  tabObjectives: 'Objectives and Outcomes',
  tabFaculty: 'Faculty Profiles',
  tabCurriculum: 'Curriculum',
  tabAchievements: 'Achievements',
  tabPublications: 'Publications and Research',
  tabPlacements: 'Internships and Placements',
  tabMous: 'MOUs',
  tabCommittees: 'Committees',

  navHeading: 'Quick Nav',
  navIntroduction: 'Introduction',
  navVision: 'Vision & Mission',
  navTeaching: 'Teaching',
  navHistory: 'History',
  navLabs: 'Labs',
  navPeos: 'PEOs',
  navObe: 'OBE',
  navHandbook: 'Handbook',
  navFaculty: 'All Faculty',
  navSyllabusPdfs: 'Syllabus PDFs',
  navCatalog: 'Course Catalog',
  navExplorer: 'Syllabus Explorer',
  navFirstYearPdf: 'Syllabus PDF',
  navFirstYear: 'Year 1 Syllabus',
  navMbaSyllabus: 'Syllabus',
  navAchievements: 'Achievements',
  navHonour: 'Roll of Honour',
  navPublications: 'Publications',
  navPlacements: 'Placement Highlights',
  navInternships: 'Internships',
  navMous: 'MOUs',
  navDac: 'DAC',
  navPac: 'PAC',
  navExperts: 'Domain Experts',

  introHeading: 'Introduction',
  hodCaption: "From the HOD's Desk",
  visionMissionHeading: 'Vision and Mission',
  visionTitle: 'Vision',
  missionTitle: 'Mission',
  teachingHeading: 'Innovative Teaching Methodology',
  historyHeading: 'History of the Department',
  intakeTitle: 'Year-Wise Student Intake',
  intakeTagline: 'Growing Stronger Every Year',
  intakeUnit: 'STUDENTS',
  labsHeading: 'Academic Laboratories ({count} Labs)',

  peosHeading: 'Programme Educational Objectives',
  obeHeading: 'Outcome Based Education (OBE)',
  obeUgTitle: 'B.Tech',
  obePgTitle: 'M.Tech',
  obeItems: [
    'Educational Objectives and Outcomes',
    'OBE Process Manual',
    'Course Outcomes Description Booklets',
    'Course Outcomes (COs) Attainment',
    'Program Outcomes (POs) Attainment',
  ],
  handbookHeading: 'Handbook',
  handbookTitle: 'Programme Handbook',
  handbookBody: 'Comprehensive document covering curriculum, regulations, attendance, evaluation, code of conduct and all programme-level information.',
  handbookContact: 'Available from the department office. Contact your HOD or email',
  handbookEmail: 'info@mlrinstitutions.ac.in',

  facultyHeading: 'Faculty Profiles',
  facultyIntro: 'The department is led by a doctoral-strong team across teaching, research and industry engagement. Total faculty:',
  allSubjects: 'All Subjects',
  viewProfile: 'View profile',

  achievementsHeading: 'Achievements',
  studentAchievements: 'Student Achievements',
  facultyAchievements: 'Faculty Achievements',
  achievementsEmpty: 'Faculty achievements for this department will be updated soon.',
  honourHeading: 'Roll of Honour',
  honourYear: 'Year',
  honourName: 'Name',
  honourAchievement: 'Achievement',
  honourScore: 'Score',
  honourEmpty: 'Student achievers, gold-medalists and university rank-holders are honoured each year.',

  publicationsHeading: 'Publications and Research',
  publicationsAll: 'All',
  publicationsEmpty: 'Faculty publications for this department are being compiled.',

  placementsHeading: 'Internships and Placements',
  placementHighlights: 'Placement Highlights',
  internshipsHeading: 'Internships',
  internshipCount: '{count} Students — {year}',
  placementsMore: 'See the full institute-wide placement performance on the',
  placementsMoreLink: 'Placements page',
  placementsMoreUrl: '/placements',

  mousHeading: 'MOUs',
  mousIntro: 'Memorandums of Understanding with industry, research and academic organisations specific to this department.',
  mousEmpty: 'MoU details for this department will be added soon.',

  committeesHeading: 'Departmental Committees',
  committeeNote: 'Senior internal & external advisors shaping departmental direction.',
};
export type DeptLabels = typeof DEPT_LABELS;

export const DEPT_CURRICULUM = {
  heading: 'Curriculum',
  pdfsHeading: 'Syllabus PDFs',
  pdfsEmpty: 'Complete syllabus PDFs for this programme will be published here soon.',
  completeSyllabus: '{regulation} Complete Syllabus',
  view: 'View',
  download: 'Download',
  catalogHeading: 'Online Course Catalog',
  catalogTitle: '{regulation} Course Catalog',
  catalogMeta: '{regulation} · all semesters',
  catalogOpen: 'Open ↗',
  subjectsHeading: 'Subject-wise Syllabus',
  subjectsEmpty: "Subject-wise data for {regulation} hasn't been published yet.",
  yearSemester: 'Year {year} · Semester {semester}',
  semesterTitle: 'Semester {semester}',
  codeColumn: 'Code',
  subjectColumn: 'Subject',
  pdfColumn: 'PDF',
  viewSubject: 'View ↗',

  firstYearIntro:
    'Every B.Tech branch shares a common first year — mathematics, sciences, programming and communication — delivered by the Department of Humanities and Sciences. Select a branch below to view its Year 1 syllabus.',
  branchHeading: 'Branch',
  showingBefore: 'Showing Year 1 of the',
  showingAfter: 'syllabus.',
  firstYearPdfTitle: '{branch} Complete Syllabus',
  firstYearPdfMeta: 'Full 4-year programme document',
  firstYearHeading: 'Year 1 — Subject-wise Syllabus',
  branches: [
    { program: 'cse', code: 'CSE', label: 'Computer Science and Engineering' },
    { program: 'cse-ds', code: 'CSE-DS', label: 'CSE (Data Science)' },
    { program: 'aiml', code: 'AIML', label: 'CSE (AI and ML)' },
    { program: 'ece', code: 'ECE', label: 'Electronics and Communication Engineering' },
    { program: 'eee', code: 'EEE', label: 'Electrical and Electronics Engineering' },
    { program: 'mechanical', code: 'MECH', label: 'Mechanical Engineering' },
    { program: 'aeronautical', code: 'AERO', label: 'Aeronautical Engineering' },
  ],

  mbaHeading: 'Syllabus',
  mbaTitle: 'MBA R25 Syllabus',
  mbaMeta: '2025 regulation · Word document',
  mbaFile: '/syllabus/mba-r25-syllabus.docx',
};
export type DeptCurriculum = typeof DEPT_CURRICULUM;

export const UG_PAGE = { engineeringItalic: 'branches' };

export const PG_PAGE = {
  mTechItalic: 'specialisations',
  specialisations: [
    { code: 'MTech-CSE', name: 'Computer Science & Engineering', body: 'AI/ML and systems specialisations.' },
    { code: 'MTech-VLSI', name: 'VLSI System Design', body: 'Front-end and back-end VLSI tracks with FPGA labs.' },
    { code: 'MTech-PS', name: 'Power Systems', body: 'Smart grid, renewables and protection.' },
    { code: 'MTech-AERO', name: 'Aerospace Propulsion', body: 'Propulsion, materials and unmanned systems.' },
  ],
  mbaHeading: 'MBA',
  mbaItalic: '(Management)',
  mbaButtonLink: '/departments/mba',
};

export const SYLLABUS_REGULATION_PAGE = {
  heroEyebrow: '{regulation} · {program}',
  heroTitle: 'Full programme',
  heroItalic: 'syllabus.',
  heroText: 'All eight semesters of the {program} programme under {regulation}. Click any subject to open its syllabus PDF.',
  notPublished: "Subject-wise data for {regulation} hasn't been published yet.",
  backLink: '← Back to {program}',
  yearSemester: 'Year {year} · Semester {semester}',
  semesterTitle: 'Semester {semester}',
};

export const SYLLABUS_SEMESTER_PAGE = {
  heroEyebrow: '{regulation} · {program}',
  heroTitle: 'Year {year} ·',
  heroItalic: 'Sem {semester} Syllabus',
  heroText: 'Subject-wise syllabus PDFs for the {program} programme under regulation {regulation}. Click any subject to open its syllabus.',
  coursesItalic: 'this semester',
  notPublished:
    'A subject-wise breakdown for {regulation} Semester {semester} isn’t published yet. You can still download the complete syllabus for this regulation.',
  backLink: '← Back to {program} · Academics',
  subjectCount: '{count} subjects · click a row to open the syllabus PDF.',
  otherSemestersItalic: 'in this regulation',
  otherSemestersText: 'Switch between semesters within {regulation} for the {program} programme.',
  semesterButton: 'Sem {semester}',
  regulationButton: 'Switch to {regulation}',
};

export const FACULTY_PROFILE_PAGE = {
  heroEyebrow: 'Faculty',
  experienceYears: '{years} years',
  orcid: 'ORCID',
  backLink: '{department} Department',
  departmentNames: [
    { dept: 'cse', name: 'Computer Science & Engineering' },
    { dept: 'cse-ds', name: 'Computer Science & Data Science' },
    { dept: 'aiml', name: 'CSE (AI & ML)' },
    { dept: 'csit', name: 'Computer Science & Information Technology' },
    { dept: 'it', name: 'Information Technology' },
    { dept: 'ece', name: 'Electronics & Communication Engineering' },
    { dept: 'eee', name: 'Electrical & Electronics Engineering' },
    { dept: 'mechanical', name: 'Mechanical Engineering' },
    { dept: 'aeronautical', name: 'Aeronautical Engineering' },
    { dept: 'mba', name: 'Master of Business Administration' },
    { dept: 'hs', name: 'Humanities & Sciences' },
  ],
};
