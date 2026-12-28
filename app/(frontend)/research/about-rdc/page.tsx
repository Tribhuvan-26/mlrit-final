import type { Metadata } from 'next';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import { AboutRDCell } from '@/components/ResearchOverviewSections';
import { getPageData } from '@/lib/content/page-data';
import { ABOUT_RDC } from '@/lib/content/pages/research-data';

export const metadata: Metadata = { title: 'About R&D Cell — MLRIT Research' };

export default async function AboutRDCPage() {
  return (
    <>
      <ResearchQuickNav active="/research/about-rdc" />
      <AboutRDCell d={await getPageData('research/about-rdc', ABOUT_RDC)} />
    </>
  );
}
