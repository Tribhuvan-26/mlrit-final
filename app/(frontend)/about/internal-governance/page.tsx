import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { INTERNAL_GOVERNANCE } from '@/lib/content/pages/about-data';

import InternalGovernancePageView from './InternalGovernancePageView';

/**
 * Server half of page.tsx: reads the CMS section so the client
 * view below can render it. The view keeps all the interactivity.
 */
export default async function InternalGovernancePage() {
  const row = await getSection('about', 'internal-governance').catch(() => null);
  return (
    <InternalGovernancePageView
      content={(row?.content ?? {}) as Record<string, unknown>}
      d={await getPageData('about/internal-governance', INTERNAL_GOVERNANCE)}
    />
  );
}
