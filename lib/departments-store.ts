import { cache } from 'react';

import { getPageData } from './content/page-data';
import {
  DEPT_ACHIEVEMENTS, DEPT_COMMITTEES, DEPT_INTAKE, DEPT_LABS, DEPT_MOUS, DEPT_OBJECTIVES,
  DEPT_PLACEMENTS, DEPT_PROFILE, DEPT_PUBLICATIONS, DEPT_REELS, DEPT_SUBJECTS,
} from './content/pages/departments-data';
import { DEPARTMENTS, type Department } from './departments';
import { DEPT_DATA, type DeptData } from './dept-data';

const getProfiles = cache(async () => (await getPageData('departments/profile', DEPT_PROFILE)).departments);
const getReels = cache(async () => (await getPageData('departments/reels', DEPT_REELS)).reels);

/**
 * The departments with their saved copy. Which departments exist, their level
 * and accent stay in code: the Faculty collection and the routes depend on them.
 */
export const getDepartments = cache(async (): Promise<Department[]> => {
  const [profiles, reels] = await Promise.all([getProfiles(), getReels()]);
  return DEPARTMENTS.map((d) => {
    const p = profiles.find((row) => row.dept === d.slug);
    if (!p) return d;
    return {
      ...d,
      code: p.code,
      name: p.name,
      short: p.shortName,
      degree: p.degree,
      duration: p.duration,
      levelLabel: p.level,
      tagline: p.tagline,
      hod: { name: p.hodName, title: p.hodTitle },
      reels: reels.filter((r) => r.dept === d.slug),
    };
  });
});

export const getDepartment = async (slug: string) => (await getDepartments()).find((d) => d.slug === slug);

export async function getDeptData(slug: string): Promise<DeptData> {
  const [profiles, objectives, labs, intake, achievements, publications, placements, mous, committees, subjects] = await Promise.all([
    getProfiles(),
    getPageData('departments/objectives', DEPT_OBJECTIVES),
    getPageData('departments/labs', DEPT_LABS),
    getPageData('departments/intake', DEPT_INTAKE),
    getPageData('departments/achievements', DEPT_ACHIEVEMENTS),
    getPageData('departments/publications', DEPT_PUBLICATIONS),
    getPageData('departments/placements', DEPT_PLACEMENTS),
    getPageData('departments/mous', DEPT_MOUS),
    getPageData('departments/committees', DEPT_COMMITTEES),
    getPageData('departments/subjects', DEPT_SUBJECTS),
  ]);
  const own = <T extends { dept: string }>(rows: readonly T[]) => rows.filter((r) => r.dept === slug);
  const bundled = DEPT_DATA[slug];
  const p = profiles.find((row) => row.dept === slug);

  return {
    vision: p?.vision ?? bundled.vision,
    mission: p?.mission ?? bundled.mission,
    history: p?.history ?? bundled.history,
    introduction: p?.introduction ?? bundled.introduction,
    hodMessage: p?.hodMessage ?? bundled.hodMessage,
    hod2Message: p?.hod2Message,
    teachingMethodology: p?.teachingMethodology ?? bundled.teachingMethodology,
    publicationsNote: p?.publicationsNote,
    placementNote: p?.placementNote,
    internNote: p?.internshipNote,
    mouNote: p?.mouNote,
    intakeGrowth: own(intake.intake),
    peos: own(objectives.peos).map(({ code, text }) => ({ id: code, text })),
    labs: own(labs.labs),
    // Only shown when the Faculty collection has nobody in this department.
    faculty: bundled.faculty,
    studentAchievements: own(achievements.achievements),
    rollOfHonour: own(achievements.rollOfHonour),
    publications: own(publications.publications),
    placementStats: own(placements.placementStats),
    internStats: own(placements.internshipStats),
    internships: own(placements.internships),
    internList: own(placements.internshipPoints).map((r) => r.text),
    mous: own(mous.mous),
    committees: own(committees.committees),
    facultySubjects: Object.fromEntries(own(subjects.subjects).map((r) => [r.faculty, r.subject])),
  };
}
