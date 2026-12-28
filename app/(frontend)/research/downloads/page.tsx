import type { Metadata } from 'next';
import ResearchQuickNav from '@/components/ResearchQuickNav';
import { Downloads } from '@/components/ResearchOverviewSections';
import { getDownloads } from './data';

export const metadata: Metadata = { title: 'Downloads — MLRIT Research' };

// Edited under Research, Downloads in the admin; a publish shows within a minute.
export const revalidate = 60;

export default async function ResearchDownloadsPage() {
  return (
    <>
      <ResearchQuickNav active="/research/downloads" />
      <Downloads {...await getDownloads()} />
    </>
  );
}
