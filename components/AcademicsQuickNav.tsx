import { getPageData } from '@/lib/content/page-data';
import { ACADEMICS_QUICK_NAV } from '@/lib/content/pages/admissions-data-nav';

import AcademicsQuickNavView from './AcademicsQuickNavView';

export default async function AcademicsQuickNav({ active }: { active: string }) {
  return <AcademicsQuickNavView active={active} nav={await getPageData('academics/quick-nav', ACADEMICS_QUICK_NAV)} />;
}
