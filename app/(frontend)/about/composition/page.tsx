import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AboutQuickNav from '@/components/AboutQuickNav';
import { getAllFaculty } from '@/lib/faculty-store';
import { getPageData } from '@/lib/content/page-data';
import { COMPOSITION } from '@/lib/content/pages/about-data';
import CompositionView from './CompositionView';

export const metadata: Metadata = {
  title: 'Council of Deans and Heads — MLRIT',
  description: 'The Deans, Associate Deans and Heads of Department of MLR Institute of Technology.',
};

export default async function CompositionPage() {
  const [d, faculty] = await Promise.all([getPageData('about/composition', COMPOSITION), getAllFaculty()]);
  const profilePhoto = new Map(faculty.map((f) => [f.slug, f.image]));
  const people = d.people.map((p) => ({ ...p, photo: p.photo || profilePhoto.get(p.facultySlug) || '' }));

  return (
    <>
      <PageHeader
        eyebrow={d.headerEyebrow}
        title={d.headerTitle}
        italic={d.headerItalic}
        dek={d.headerIntro}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Council of Deans and Heads' }]}
        variant="green"
      />
      <AboutQuickNav active="/about/composition" />
      <CompositionView d={{ ...d, people }} />
    </>
  );
}
