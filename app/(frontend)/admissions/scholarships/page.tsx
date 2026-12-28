import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { SCHOLARSHIPS } from '@/lib/content/pages/admissions-data-guides';

import ScholarshipsPageView from './ScholarshipsPageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function ScholarshipsPage() {
  const row = await getSection('admissions', 'scholarships').catch(() => null);
  const data = await getPageData('admissions/scholarships', SCHOLARSHIPS);
  return <ScholarshipsPageView content={(row?.content ?? {}) as Record<string, unknown>} data={data} />;
}
