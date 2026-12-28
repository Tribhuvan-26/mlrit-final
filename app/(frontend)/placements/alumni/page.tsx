import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { PLACEMENTS_ALUMNI } from '@/lib/content/pages/placements-data-alumni';

import PlacementsAlumniPageView from './PlacementsAlumniPageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function PlacementsAlumniPage() {
  const row = await getSection('placements', 'alumni').catch(() => null);
  const d = await getPageData('placements/alumni', PLACEMENTS_ALUMNI);
  return <PlacementsAlumniPageView content={(row?.content ?? {}) as Record<string, unknown>} d={d} />;
}
