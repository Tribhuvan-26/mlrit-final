import type { Metadata } from 'next';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import { ResearchAreas } from '@/components/ResearchOverviewSections';
import { getPageData } from '@/lib/content/page-data';
import { RESEARCH_AREAS } from '@/lib/content/pages/research-data';

export const metadata: Metadata = { title: 'Research Areas & Thrust Areas — MLRIT Research' };

export default async function ResearchAreasPage() {
  return (
    <>
      <ResearchQuickNav active="/research/areas" />
      <ResearchAreas d={await getPageData('research/areas', RESEARCH_AREAS)} />
    </>
  );
}
