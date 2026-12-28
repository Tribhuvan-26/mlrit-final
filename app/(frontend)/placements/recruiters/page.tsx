import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { PLACEMENTS_RECRUITERS } from '@/lib/content/pages/placements-data';
import { asGalleryItems } from '@/lib/content/values';
import { recruiterLogosFrom } from '@/lib/placements';

import { getMous } from '../saved';
import RecruitersPage from './RecruitersPage';

// Logos come from the same CMS field the homepage marquee reads, so the two
// cannot drift. ISR window matches the homepage; an unsaved gallery falls back
// to the bundled list inside recruiterLogosFrom().
export const revalidate = 60;

export default async function PlacementsRecruitersRoute() {
  // Never let a CMS lookup take the page down — fall back to bundled logos.
  const row = await getSection('placements', 'recruiters').catch(() => null);
  return (
    <RecruitersPage
      logos={recruiterLogosFrom(asGalleryItems(row?.content.logos))}
      mous={await getMous()}
      d={await getPageData('placements/recruiters', PLACEMENTS_RECRUITERS)}
    />
  );
}
