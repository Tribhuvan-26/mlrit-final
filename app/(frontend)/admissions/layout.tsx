import { AdmissionsNavProvider } from '@/components/AdmissionsQuickNav';
import { getPageData } from '@/lib/content/page-data';
import { ADMISSIONS_QUICK_NAV } from '@/lib/content/pages/admissions-data-nav';

export default async function AdmissionsLayout({ children }: { children: React.ReactNode }) {
  return <AdmissionsNavProvider value={await getPageData('admissions/quick-nav', ADMISSIONS_QUICK_NAV)}>{children}</AdmissionsNavProvider>;
}
