import type { Metadata } from 'next';
import { getClubs } from '@/lib/clubs-store';
import { getPageData } from '@/lib/content/page-data';
import { CLUBS_INDEX } from '@/lib/content/pages/clubs-data';
import ClubsPage from './ClubsPage';

export const metadata: Metadata = {
  title: 'Clubs & Societies | MLR Institute of Technology',
  description:
    'Explore 17 student-led clubs at MLRIT — technical, cultural, social, sports, literary, innovation, and entrepreneurship communities that celebrate campus life.',
};

export default async function Page() {
  const [clubs, content] = await Promise.all([getClubs(), getPageData('clubs/index', CLUBS_INDEX)]);
  const cards = clubs.map(({ id, name, category, description, image, hasDetailPage }) => ({
    id, name, category, description, image, hasDetailPage,
  }));
  return <ClubsPage clubs={cards} content={content} />;
}
