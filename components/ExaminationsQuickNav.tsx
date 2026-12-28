import QuickNavBar from '@/components/examinations/QuickNavBar';
import { getPageData } from '@/lib/content/page-data';
import { EXAM_MENU } from '@/lib/content/pages/examinations-data';

export default async function ExaminationsQuickNav({ active }: { active: string }) {
  const { items } = await getPageData('examinations/menu', EXAM_MENU);
  return <QuickNavBar active={active} items={items} />;
}
