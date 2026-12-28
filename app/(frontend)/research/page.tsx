import type { Metadata } from 'next';
import ResearchHero from '@/components/ResearchHero';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import ResearchOverviewSections from '@/components/ResearchOverviewSections';
import { getPageData } from '@/lib/content/page-data';
import {
  ABOUT_RDC, RESEARCH_AREAS, RESEARCH_COMMITTEES, RESEARCH_FACILITIES, RESEARCH_OVERVIEW,
} from '@/lib/content/pages/research-data';
import { getDownloads } from './downloads/data';

export const metadata: Metadata = {
  title: 'Research & Development — MLRIT',
  description:
    'Research and innovation at MLR Institute of Technology — R&D Cell, research areas, committees, sponsored projects, centres, facilities, publications and contact.',
};

export default async function ResearchPage() {
  const [rdc, areas, committees, facilities, overview, downloads] = await Promise.all([
    getPageData('research/about-rdc', ABOUT_RDC),
    getPageData('research/areas', RESEARCH_AREAS),
    getPageData('research/committees', RESEARCH_COMMITTEES),
    getPageData('research/facilities', RESEARCH_FACILITIES),
    getPageData('research/overview', RESEARCH_OVERVIEW),
    getDownloads(),
  ]);
  return (
    <>
      <ResearchHero
        title="Research and Development"
        italic="at MLR Institute of Technology."
        dek="MLR Institute of Technology drives research through an independent R&D Cell — promoting, monitoring and elevating the research culture across faculty, scholars and student innovators."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Research' }, { label: 'Overview' }]}
      />
      <ResearchQuickNav active="/research" />
      <ResearchOverviewSections
        rdc={rdc}
        areas={areas}
        committees={committees}
        facilities={facilities}
        overview={overview}
        downloads={downloads}
      />
    </>
  );
}
