import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { DISCOVER_MLR } from '@/lib/content/pages/student-life-data';
import VirtualTourSection from './VirtualTourSection';

export const metadata: Metadata = {
  title: 'Discover MLR — Virtual Campus Tour | MLRIT',
  description:
    'Step inside MLRIT through official 360° panoramas. Explore classrooms, labs, sports facilities, the library, cafeteria, and every corner of our Hyderabad campus.',
};

export default async function DiscoverMLRPage() {
  return <VirtualTourSection d={await getPageData('student-life/discover-mlr', DISCOVER_MLR)} />;
}
