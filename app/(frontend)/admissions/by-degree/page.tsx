import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { BY_DEGREE } from '@/lib/content/pages/admissions-data';

import ByDegreePageView from './ByDegreePageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function ByDegreePage() {
  const row = await getSection('admissions', 'by-degree').catch(() => null);
  const data = await getPageData('admissions/by-degree', BY_DEGREE);
  return <ByDegreePageView content={(row?.content ?? {}) as Record<string, unknown>} data={data} />;
}
