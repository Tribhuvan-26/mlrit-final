import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AboutQuickNav from '@/components/AboutQuickNav';
import { getAllFaculty } from '@/lib/faculty-store';
import { getPageData } from '@/lib/content/page-data';
import { COMPOSITION } from '@/lib/content/pages/about-data';
import CompositionView from './CompositionView';

/** The page's name in the breadcrumb and browser tab follows the editable title. */
const pageName = (title: string) => title.replace(/\.$/, '');

export async function generateMetadata(): Promise<Metadata> {
  const d = await getPageData('about/composition', COMPOSITION);
  return { title: `${pageName(d.headerItalic)} — MLRIT`, description: d.headerIntro };
}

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
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: pageName(d.headerItalic) }]}
        variant="green"
      />
      <AboutQuickNav active="/about/composition" />
      <CompositionView d={{ ...d, people }} />
    </>
  );
}
