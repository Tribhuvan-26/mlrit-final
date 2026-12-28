import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { ADMISSIONS_OVERVIEW } from '@/lib/content/pages/admissions-data';

import AdmissionsPageView from './AdmissionsPageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function AdmissionsPage() {
  const row = await getSection('admissions', 'overview').catch(() => null);
  const data = await getPageData('admissions/overview', ADMISSIONS_OVERVIEW);
  return <AdmissionsPageView content={(row?.content ?? {}) as Record<string, unknown>} data={data} />;
}
