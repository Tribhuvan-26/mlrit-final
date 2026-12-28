import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEPARTMENTS } from '@/lib/departments';
import { getDepartment, getDeptData } from '@/lib/departments-store';
import { getProgramSyllabus, getSyllabusDocuments, type ProgramSyllabus } from '@/lib/syllabus-store';
import { getPageData } from '@/lib/content/page-data';
import { DEPT_CURRICULUM, DEPT_LABELS, type DeptCurriculum } from '@/lib/content/pages/departments-data';
import DepartmentDetail from '@/components/sections/DepartmentDetail';
import { getFacultyByDepartment } from '@/lib/faculty-store';

export const revalidate = 60;

export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const d = await getDepartment(params.slug);
  if (!d) return { title: 'Department — MLRIT' };
  return { title: `${d.name} — MLRIT`, description: d.tagline };
}

/** The first-year department (hs) shows semesters 1 and 2 of every branch; the others show their own programme. */
async function syllabusFor(slug: string, branches: DeptCurriculum['branches']): Promise<Record<string, ProgramSyllabus>> {
  if (slug !== 'hs') return { [slug]: await getProgramSyllabus(slug) };
  const entries = await Promise.all(
    branches.map(async ({ program }) => {
      const full = await getProgramSyllabus(program);
      const firstYear = Object.entries(full).map(([reg, sems]) => [reg, { 1: sems[1] ?? [], 2: sems[2] ?? [] }]);
      return [program, Object.fromEntries(firstYear)] as const;
    })
  );
  return Object.fromEntries(entries);
}

export default async function DepartmentPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const d = await getDepartment(params.slug);
  if (!d) notFound();
  const [faculty, data, labels, curriculum, documents] = await Promise.all([
    getFacultyByDepartment(d.slug),
    getDeptData(d.slug),
    getPageData('departments/labels', DEPT_LABELS),
    getPageData('departments/curriculum', DEPT_CURRICULUM),
    getSyllabusDocuments(),
  ]);
  const syllabus = await syllabusFor(d.slug, curriculum.branches);
  return (
    <DepartmentDetail
      department={d}
      data={data}
      faculty={faculty}
      labels={labels}
      curriculum={curriculum}
      documents={documents}
      syllabus={syllabus}
    />
  );
}
