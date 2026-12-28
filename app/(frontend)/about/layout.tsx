import type { Metadata } from 'next';
import { AboutNavProvider } from '@/components/AboutQuickNav';
import { getPageData } from '@/lib/content/page-data';
import { ABOUT_NAV } from '@/lib/content/pages/about-data-nav';

export const metadata: Metadata = {
  title: 'About MLRIT — Marri Laxman Reddy Institute of Technology',
  description:
    'Founded in 2005, MLRIT is a premier autonomous engineering institution under KMR Educational Society — JNTUH affiliated, AICTE approved, NAAC accredited. Twenty years, eleven thousand students, seven thousand alumni placed worldwide.',
};

export default async function AboutLayout({ children }: { children: React.ReactNode }) {
  return <AboutNavProvider value={await getPageData('about/quick-nav', ABOUT_NAV)}>{children}</AboutNavProvider>;
}
