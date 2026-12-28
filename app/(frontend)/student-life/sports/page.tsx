import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { SPORTS } from '@/lib/content/pages/student-life-data-sports';
import SportsPage from './SportsPage';

export const metadata: Metadata = {
  title: 'Sports at MLRIT — Champions in the Making',
  description:
    'World-class indoor stadium, floodlit cricket ground, resident coaching staff, and a legacy of national and international champions. Explore sports life at MLR Institute of Technology.',
};

export default async function Page() {
  return <SportsPage d={await getPageData('student-life/sports', SPORTS)} />;
}
