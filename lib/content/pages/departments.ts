import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import {
  DEPT_ACHIEVEMENTS, DEPT_COMMITTEES, DEPT_CURRICULUM, DEPT_INTAKE, DEPT_LABELS, DEPT_LABS, DEPT_MOUS, DEPT_OBJECTIVES,
  DEPT_PLACEMENTS, DEPT_PROFILE, DEPT_PUBLICATIONS, DEPT_REELS, DEPT_SUBJECTS, FACULTY_PROFILE_PAGE, PG_PAGE,
  SYLLABUS_REGULATION_PAGE, SYLLABUS_SEMESTER_PAGE, UG_PAGE,
} from './departments-data';
import { SYLLABUS_DOCUMENTS, SYLLABUS_PAGES } from './departments-data-syllabus';

const DEPT = 'Department (cse, cse-ds, aiml, csit, it, ece, eee, mechanical, aeronautical, mba, hs)';
const PROGRAM = 'Programme (cse, cse-ds, aiml, ece, eee, mechanical, aeronautical)';
const REGULATION = 'Regulation (r25, r22, mlr20, mlr18)';

const COURSES = {
  courses: 'Subjects — R25 and R22',
  'courses.regulation': REGULATION,
  'courses.semester': 'Semester (1 to 8)',
  'courses.title': 'Subject',
  'courses.pdf': 'Syllabus PDF',
  olderCourses: 'Subjects — MLR20 and MLR18',
  'olderCourses.regulation': REGULATION,
  'olderCourses.semester': 'Semester (1 to 8)',
  'olderCourses.title': 'Subject',
  'olderCourses.pdf': 'Syllabus PDF',
};

/** New sections, keyed `page/section`. */
export const DEPARTMENTS_SECTIONS = {
  'departments/profile': /*#__PURE__*/ auto('Departments — Profiles', '/departments/cse', DEPT_PROFILE, {
    'departments.dept': DEPT,
    'departments.level': 'Level shown (UG or PG)',
    'departments.hodName': 'HOD name (used if no faculty member is marked as HOD)',
    'departments.hodTitle': 'HOD title (used if no faculty member is marked as HOD)',
    'departments.hodMessage': 'HOD message (a message on the HOD’s Faculty record wins)',
    'departments.hod2Message': 'Second HOD message',
    'departments.publicationsNote': 'Text when there are no publications',
    'departments.placementNote': 'Note under the placement figures',
    'departments.internshipNote': 'Note under the internships',
    'departments.mouNote': 'Text when there are no MoUs',
  }),
  'departments/reels': /*#__PURE__*/ auto('Departments — Student reels', '/departments/cse', DEPT_REELS, {
    'reels.dept': DEPT,
    'reels.reelUrl': 'Instagram link',
    'reels.thumbnail': 'Photo',
  }),
  'departments/objectives': /*#__PURE__*/ auto('Departments — Educational objectives', '/departments/cse', DEPT_OBJECTIVES, {
    peos: 'Programme educational objectives',
    'peos.dept': DEPT,
  }),
  'departments/labs': /*#__PURE__*/ auto('Departments — Labs', '/departments/cse', DEPT_LABS, {
    'labs.dept': DEPT,
    'labs.desc': 'Description',
  }),
  'departments/intake': /*#__PURE__*/ auto('Departments — Student intake chart', '/departments/cse', DEPT_INTAKE, { 'intake.dept': DEPT }),
  'departments/achievements': /*#__PURE__*/ auto('Departments — Achievements', '/departments/cse', DEPT_ACHIEVEMENTS, {
    achievements: 'Student achievements',
    'achievements.dept': DEPT,
    'achievements.desc': 'Description',
    'rollOfHonour.dept': DEPT,
  }),
  'departments/publications': /*#__PURE__*/ auto('Departments — Publications', '/departments/cse', DEPT_PUBLICATIONS, { 'publications.dept': DEPT }),
  'departments/placements': /*#__PURE__*/ auto('Departments — Placements and internships', '/departments/cse', DEPT_PLACEMENTS, {
    placementStats: 'Placement figures',
    'placementStats.dept': DEPT,
    internshipStats: 'Internship figures',
    'internshipStats.dept': DEPT,
    'internships.dept': DEPT,
    internshipPoints: 'Internship bullet points',
    'internshipPoints.dept': DEPT,
  }),
  'departments/mous': /*#__PURE__*/ auto('Departments — MoUs', '/departments/cse', DEPT_MOUS, {
    mous: 'MoUs',
    'mous.dept': DEPT,
    'mous.domain': 'Description',
  }),
  'departments/committees': /*#__PURE__*/ auto('Departments — Committees', '/departments/cse', DEPT_COMMITTEES, { 'committees.dept': DEPT }),
  'departments/subjects': /*#__PURE__*/ auto('Departments — Faculty subject filter', '/departments/hs', DEPT_SUBJECTS, {
    subjects: 'Subject of each faculty member',
    'subjects.dept': DEPT,
    'subjects.faculty': 'Faculty member (the last part of their profile link)',
  }),
  'departments/labels': /*#__PURE__*/ auto('Departments — Headings and labels', '/departments/cse', DEPT_LABELS, {
    labsHeading: 'Labs heading ({count} becomes the number of labs)',
    internshipCount: 'Internship count (keep {count} and {year})',
  }),
  'departments/curriculum': /*#__PURE__*/ auto('Departments — Curriculum tab', '/departments/cse', DEPT_CURRICULUM, {
    completeSyllabus: 'Complete syllabus title (keep {regulation})',
    catalogTitle: 'Catalog title (keep {regulation})',
    catalogMeta: 'Catalog caption (keep {regulation})',
    subjectsEmpty: 'Text when a regulation has no subjects (keep {regulation})',
    yearSemester: 'Year and semester (keep {year} and {semester})',
    semesterTitle: 'Semester title (keep {semester})',
    firstYearIntro: 'First-year department: introduction',
    showingBefore: 'First-year department: text before the branch name',
    showingAfter: 'First-year department: text after the branch name',
    firstYearPdfTitle: 'First-year department: PDF title (keep {branch})',
    firstYearPdfMeta: 'First-year department: PDF caption',
    firstYearHeading: 'First-year department: subjects heading',
    branches: 'First-year department: branches',
    'branches.program': PROGRAM,
    mbaTitle: 'MBA syllabus title (also on the PG page)',
    mbaMeta: 'MBA syllabus caption (also on the PG page)',
    mbaFile: 'MBA syllabus file (also on the PG page)',
  }),
  'syllabus/documents': /*#__PURE__*/ auto('Syllabus — Regulations and complete PDFs', '/departments/syllabus/cse/r25', SYLLABUS_DOCUMENTS, {
    regulations: 'Regulations, newest first',
    'regulations.slug': 'Short name in links (r25, r22, mlr20, mlr18)',
    completePdfs: 'Complete syllabus PDFs',
    'completePdfs.program': PROGRAM,
    'completePdfs.regulation': REGULATION,
    fallbackPdfs: 'PDF opened by subjects that have none of their own',
    'fallbackPdfs.program': PROGRAM,
    'fallbackPdfs.regulation': REGULATION,
  }),
  'syllabus/cse': /*#__PURE__*/ auto('Syllabus — CSE', '/departments/syllabus/cse/r25', SYLLABUS_PAGES.cse, COURSES),
  'syllabus/cse-ds': /*#__PURE__*/ auto('Syllabus — CSE (Data Science)', '/departments/syllabus/cse-ds/r22', SYLLABUS_PAGES['cse-ds'], COURSES),
  'syllabus/aiml': /*#__PURE__*/ auto('Syllabus — AI & ML', '/departments/syllabus/aiml/r25', SYLLABUS_PAGES.aiml, COURSES),
  'syllabus/ece': /*#__PURE__*/ auto('Syllabus — ECE', '/departments/syllabus/ece/r22', SYLLABUS_PAGES.ece, COURSES),
  'syllabus/eee': /*#__PURE__*/ auto('Syllabus — EEE', '/departments/syllabus/eee/r22', SYLLABUS_PAGES.eee, COURSES),
  'syllabus/mechanical': /*#__PURE__*/ auto('Syllabus — Mechanical', '/departments/syllabus/mechanical/r22', SYLLABUS_PAGES.mechanical, COURSES),
  'syllabus/aeronautical': /*#__PURE__*/ auto('Syllabus — Aeronautical', '/departments/syllabus/aeronautical/r22', SYLLABUS_PAGES.aeronautical, COURSES),
} as const satisfies Record<string, SectionConfig>;

const MARKERS = 'words in {brackets} are filled in';

/** Content added to a section already declared in sections.ts. */
export const DEPARTMENTS_EXTRA: Record<string, Extra> = {
  'departments/ug': { data: UG_PAGE },
  'departments/pg': { data: PG_PAGE },
  'site/syllabus-regulation': {
    data: SYLLABUS_REGULATION_PAGE,
    labels: { heroEyebrow: `Hero eyebrow (${MARKERS})`, heroText: `Hero text (${MARKERS})` },
  },
  'site/syllabus-semester': {
    data: SYLLABUS_SEMESTER_PAGE,
    labels: { heroEyebrow: `Hero eyebrow (${MARKERS})`, heroText: `Hero text (${MARKERS})` },
  },
  'site/faculty-profile': { data: FACULTY_PROFILE_PAGE, labels: { 'departmentNames.dept': DEPT } },
};
