import { cache } from 'react';

import { getPageData } from './content/page-data';
import { SYLLABUS_DOCUMENTS, SYLLABUS_PAGES, type SyllabusProgram } from './content/pages/departments-data-syllabus';
import type { SyllabusCourse } from './syllabus-data';

/** regulation -> semester number (1-8) -> courses */
export type ProgramSyllabus = Record<string, Record<number, SyllabusCourse[]>>;

const isProgram = (slug: string): slug is SyllabusProgram => Object.prototype.hasOwnProperty.call(SYLLABUS_PAGES, slug);

/** Regulations (newest first) and the complete-syllabus PDFs of each programme. */
export const getSyllabusDocuments = cache(() => getPageData('syllabus/documents', SYLLABUS_DOCUMENTS));

/** One programme's subjects. A subject without its own PDF opens the regulation's complete syllabus where there is one. */
export const getProgramSyllabus = cache(async (program: string): Promise<ProgramSyllabus> => {
  if (!isProgram(program)) return {};
  const [{ courses, olderCourses }, { fallbackPdfs }] = await Promise.all([
    getPageData(`syllabus/${program}`, SYLLABUS_PAGES[program]),
    getSyllabusDocuments(),
  ]);
  const out: ProgramSyllabus = {};
  for (const { regulation: typed, semester, code, title, pdf } of [...courses, ...olderCourses]) {
    const regulation = typed.toLowerCase();
    const fallback = fallbackPdfs.find((f) => f.program === program && f.regulation.toLowerCase() === regulation)?.pdf;
    ((out[regulation] ??= {})[semester] ??= []).push({ code, title, pdf: pdf || fallback || '' });
  }
  return out;
});

/** Every programme, in the shape of SYLLABUS_DATA. */
export async function getSyllabus(): Promise<Record<string, ProgramSyllabus>> {
  const programs = Object.keys(SYLLABUS_PAGES);
  const all = await Promise.all(programs.map((p) => getProgramSyllabus(p)));
  return Object.fromEntries(programs.map((p, i) => [p, all[i]]));
}

export async function getSyllabusCourses(program: string, regulation: string, sem: number): Promise<SyllabusCourse[]> {
  return (await getProgramSyllabus(program))[regulation]?.[sem] ?? [];
}
