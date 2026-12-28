import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { COUNSELLING } from '@/lib/content/pages/admissions-data-guides';
import { ADMISSIONS_QUICK_NAV, sectionsOf } from '@/lib/content/pages/admissions-data-nav';

import CounsellingPageView from './CounsellingPageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function CounsellingPage() {
  const row = await getSection('admissions', 'counselling').catch(() => null);
  const data = await getPageData('admissions/counselling', COUNSELLING);
  const nav = await getPageData('admissions/quick-nav', ADMISSIONS_QUICK_NAV);
  return <CounsellingPageView content={(row?.content ?? {}) as Record<string, unknown>} data={data} navItems={sectionsOf(nav, '/admissions/counselling')} />;
}
