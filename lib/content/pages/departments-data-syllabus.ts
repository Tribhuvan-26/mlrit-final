import { SYLLABUS_DATA } from '../../syllabus-data';

type CourseRow = { regulation: string; semester: number; code: string; title: string; pdf: string };

const rows = (program: string, regulations: string[]): CourseRow[] =>
  regulations.flatMap((regulation) =>
    Object.entries(SYLLABUS_DATA[program]?.[regulation] ?? {}).flatMap(([semester, courses]) =>
      courses.map((c) => ({ regulation, semester: Number(semester), code: c.code, title: c.title, pdf: c.pdf }))
    )
  );

// Two lists only to keep each short enough to edit; the regulation column decides where a row shows.
const program = (slug: string) => ({
  courses: rows(slug, ['r25', 'r22']),
  olderCourses: rows(slug, ['mlr20', 'mlr18']),
});

export const SYLLABUS_PAGES = {
  aeronautical: /*#__PURE__*/ program('aeronautical'),
  aiml: /*#__PURE__*/ program('aiml'),
  cse: /*#__PURE__*/ program('cse'),
  'cse-ds': /*#__PURE__*/ program('cse-ds'),
  ece: /*#__PURE__*/ program('ece'),
  eee: /*#__PURE__*/ program('eee'),
  mechanical: /*#__PURE__*/ program('mechanical'),
};
export type SyllabusProgram = keyof typeof SYLLABUS_PAGES;

export const SYLLABUS_DOCUMENTS = {
  regulations: [
    { code: 'R25', slug: 'r25', label: '2025 regulation' },
    { code: 'R22', slug: 'r22', label: '2022 regulation' },
    { code: 'MLR20', slug: 'mlr20', label: 'MLR 2020 regulation' },
    { code: 'MLR18', slug: 'mlr18', label: 'MLR 2018 regulation' },
  ],
  completePdfs: [
    { program: 'cse', regulation: 'r25', pdf: '/syllabus/cse-r25-syllabus.pdf' },
    { program: 'cse', regulation: 'r22', pdf: '/syllabus/cse-r22-syllabus.pdf' },
    { program: 'cse', regulation: 'mlr20', pdf: '/syllabus/cse-mlr20-syllabus.pdf' },
    { program: 'cse', regulation: 'mlr18', pdf: '/syllabus/cse-mlr18-syllabus.pdf' },
    { program: 'cse-ds', regulation: 'r25', pdf: '/syllabus/cse-ds-r25-syllabus.pdf' },
    { program: 'cse-ds', regulation: 'r22', pdf: '/syllabus/cse-ds-r22-syllabus.pdf' },
    { program: 'cse-ds', regulation: 'mlr20', pdf: '/syllabus/cse-ds-mlr20-syllabus.pdf' },
    { program: 'aiml', regulation: 'r25', pdf: '/syllabus/aiml-r25-syllabus.pdf' },
    { program: 'aiml', regulation: 'r22', pdf: '/syllabus/aiml-r22-syllabus.pdf' },
    { program: 'aiml', regulation: 'mlr20', pdf: '/syllabus/aiml-mlr20-syllabus.pdf' },
    { program: 'ece', regulation: 'r25', pdf: '/syllabus/ece-r25-syllabus.pdf' },
    { program: 'ece', regulation: 'r22', pdf: '/syllabus/ece-r22-syllabus.pdf' },
    { program: 'ece', regulation: 'mlr20', pdf: '/syllabus/ece-mlr20-syllabus.pdf' },
    { program: 'eee', regulation: 'r25', pdf: '/syllabus/eee-r25-syllabus.pdf' },
    { program: 'eee', regulation: 'r22', pdf: '/syllabus/eee-r22-syllabus.pdf' },
    { program: 'eee', regulation: 'mlr20', pdf: '/syllabus/eee-mlr20-syllabus.pdf' },
    { program: 'eee', regulation: 'mlr18', pdf: '/syllabus/eee-mlr18-syllabus.pdf' },
    { program: 'mechanical', regulation: 'r25', pdf: '/syllabus/mech-r25-syllabus.pdf' },
    { program: 'mechanical', regulation: 'r22', pdf: '/syllabus/mech-r22-syllabus.pdf' },
    { program: 'mechanical', regulation: 'mlr20', pdf: '/syllabus/mech-mlr20-syllabus.pdf' },
    { program: 'mechanical', regulation: 'mlr18', pdf: '/syllabus/mech-mlr18-syllabus.pdf' },
    { program: 'aeronautical', regulation: 'r25', pdf: '/syllabus/aero-r25-syllabus.pdf' },
    { program: 'aeronautical', regulation: 'r22', pdf: '/syllabus/aero-r22-syllabus.pdf' },
    { program: 'aeronautical', regulation: 'mlr18', pdf: '/syllabus/aero-mlr18-syllabus.pdf' },
  ],
  // Opened by a subject that has no PDF of its own.
  fallbackPdfs: [
    { program: 'cse', regulation: 'r25', pdf: '/syllabus/cse-r25-complete.pdf' },
    { program: 'aiml', regulation: 'r25', pdf: '/syllabus/aiml-r25-syllabus.pdf' },
  ],
};
export type SyllabusDocuments = typeof SYLLABUS_DOCUMENTS;
