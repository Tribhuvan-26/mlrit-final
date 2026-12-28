import { PlacementsSharedProvider } from '@/components/placements/PlacementsShared';
import { getPageData } from '@/lib/content/page-data';
import { PLACEMENTS_SHARED } from '@/lib/content/pages/placements-data';

export default async function PlacementsLayout({ children }: { children: React.ReactNode }) {
  const shared = await getPageData('placements/shared', PLACEMENTS_SHARED);
  return (
    <PlacementsSharedProvider value={shared}>
      <div className="bg-white">{children}</div>
    </PlacementsSharedProvider>
  );
}
