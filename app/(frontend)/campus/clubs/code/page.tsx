import type { Metadata } from 'next';
import { getPageData } from '@/lib/content/page-data';
import { CODE } from '@/lib/content/pages/clubs-data-pages';
import CODEClubPage from './CODEClubPage';

export const metadata: Metadata = {
  title: 'CODE Club — Department Programming Home | MLRIT',
  description:
    'CODE Club MLRIT — the department-level programming home for every year, from a first "Hello, World" to final-year system design interviews. Weekly problem sets, peer debugging, and placement prep.',
};

export default async function Page() {
  return <CODEClubPage content={await getPageData('clubs/code', CODE)} />;
}
