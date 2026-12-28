import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { EWB } from '@/lib/content/pages/clubs-data-pages';
import EWBClubPage from './EWBClubPage';

export const metadata: Metadata = {
  title: 'EWB-IUCEE-IEEE — Engineering Ideas, Empowering Communities | MLRIT',
  description:
    'EWB-IUCEE-IEEE MLRIT Student Chapter — engineering ideas into community impact through sustainability projects, design thinking, global collaboration, and technical innovation since 2016.',
};

export default async function Page() {
  return <EWBClubPage content={await getPageData('clubs/ewb', EWB)} />;
}
