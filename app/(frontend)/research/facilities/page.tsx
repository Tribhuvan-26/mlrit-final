import type { Metadata } from 'next';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import { ResearchFacilities } from '@/components/ResearchOverviewSections';
import { getPageData } from '@/lib/content/page-data';
import { RESEARCH_FACILITIES } from '@/lib/content/pages/research-data';

export const metadata: Metadata = { title: 'Research Facilities — MLRIT Research' };

export default async function ResearchFacilitiesPage() {
  return (
    <>
      <ResearchQuickNav active="/research/facilities" />
      <ResearchFacilities d={await getPageData('research/facilities', RESEARCH_FACILITIES)} />
    </>
  );
}
