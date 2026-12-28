import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { SYLLABUS } from '@/lib/content/pages/examinations-data';
import { getSyllabus } from '@/lib/syllabus-store';

import SyllabusPageView from './SyllabusPageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function SyllabusPage() {
  const row = await getSection('examinations', 'syllabus').catch(() => null);
  return (
    <SyllabusPageView
      content={(row?.content ?? {}) as Record<string, unknown>}
      d={await getPageData('examinations/syllabus', SYLLABUS)}
      syllabus={await getSyllabus()}
      quickNav={<ExaminationsQuickNav active="/examinations/syllabus" />}
    />
  );
}
