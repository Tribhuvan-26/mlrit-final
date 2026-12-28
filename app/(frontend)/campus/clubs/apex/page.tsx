import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { APEX } from '@/lib/content/pages/clubs-data-pages';
import APEXClubPage from './APEXClubPage';

export const metadata: Metadata = {
  title: 'APEX — Esports & Game Development | MLRIT',
  description:
    'APEX MLRIT — an Esports and Game Development community. Founded March 2024. Games, tournaments, hackathons, and the students building them.',
};

export default async function Page() {
  return <APEXClubPage content={await getPageData('clubs/apex', APEX)} />;
}
