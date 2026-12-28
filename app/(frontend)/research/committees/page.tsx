import type { Metadata } from 'next';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import { Committees } from '@/components/ResearchOverviewSections';
import { getPageData } from '@/lib/content/page-data';
import { RESEARCH_COMMITTEES } from '@/lib/content/pages/research-data';

export const metadata: Metadata = { title: 'Research Committees — MLRIT Research' };

export default async function CommitteesPage() {
  return (
    <>
      <ResearchQuickNav active="/research/committees" />
      <Committees d={await getPageData('research/committees', RESEARCH_COMMITTEES)} />
    </>
  );
}
