import IQACQuickNavBar from '@/components/IQACQuickNavBar';
import { getPageData } from '@/lib/content/page-data';
import { NAV } from '@/lib/content/pages/iqac-data';

/** `sections` are the in-page links; only the Overview page has any. */
export default async function IQACQuickNav({ active, sections }: { active: string; sections?: { id: string; label: string }[] }) {
  const { tabs } = await getPageData('iqac/nav', NAV);
  return <IQACQuickNavBar active={active} tabs={tabs} sections={sections} />;
}
