import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { CIE } from '@/lib/content/pages/clubs-data-cie';
import CIEClubPage from './CIEClubPage';

export const metadata: Metadata = {
  title: 'CIE — Centre for Innovation & Entrepreneurship | MLRIT',
  description:
    'CIE is MLRIT’s student-run innovation and entrepreneurship centre — five verticals, hackathons, workshops, mentorship and incubation. Ideate. Build. Innovate.',
};

export default async function Page() {
  return <CIEClubPage content={await getPageData('clubs/cie', CIE)} />;
}
