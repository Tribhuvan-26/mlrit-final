import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AboutQuickNav from '@/components/AboutQuickNav';
import { getAllFaculty } from '@/lib/faculty-store';
import CompositionView, { type HodEntry } from './CompositionView';

export const metadata: Metadata = {
  title: 'Composition — MLRIT',
  description: 'The Deans, Associate Deans and Heads of Department of MLR Institute of Technology.',
};

/**
 * Heads of Department per Circular MLRIT/PRN-OFFICE/GEN/CY2/283 (18-12-2026,
 * Decentralization of Departmental Administration). Names and designations
 * follow the circular; `slug` only looks up the profile photo.
 * MBA is not covered by that circular — kept as previously published.
 */
type Row = { dept: string; name: string; designation: string; slug: string };

const EXECUTIVE: Row[] = [
  { dept: 'Aeronautical', name: 'Mr. A. Sai Kumar', designation: 'Assistant Professor', slug: 'algam-sai-kumar-aeronautical' },
  { dept: 'Computer Science', name: 'Dr. N. Prameela', designation: 'Associate Professor', slug: 'prameela-naga-cse' },
  { dept: 'Data Science', name: 'Dr. Sridhar Mourya', designation: 'Associate Professor', slug: 'sridhar-mourya-cse-ds' },
  { dept: 'AI / ML', name: 'Dr. Sivakrishna', designation: 'Associate Professor', slug: 'k-sivakrishna-aiml' },
  { dept: 'ECE', name: 'Dr. V. Thrimurthulu', designation: 'Associate Professor', slug: 'dr-v-thrimurthulu-cse' },
  { dept: 'EEE', name: 'Dr. T. Bhargava Ramu', designation: 'Associate Professor', slug: 'tirunagari-bhargava-ramu-eee' },
  { dept: 'Mechanical', name: 'Dr. N. Anuradha', designation: 'Associate Professor', slug: 'n-anuradha-mechanical' },
  { dept: 'Freshman', name: 'Dr. M. Vijaya Bhaskar Reddy', designation: 'Professor', slug: 'mopur-vijaya-bhaskar-reddy-hs' },
  { dept: 'MBA', name: 'Dr. T. Shanmugapriya', designation: 'Head of Department', slug: 'dr-t-shanmugapriya-mba' },
];

const INCHARGE: Row[] = [
  { dept: 'Aeronautical', name: 'Mr. B. Avinash', designation: 'Assistant Professor', slug: 'b-avinash-aeronautical' },
  { dept: 'Computer Science', name: 'Dr. G. Vasavi', designation: 'Associate Professor', slug: 'g-vasavi-cse' },
  { dept: 'Data Science', name: 'Mrs. V. Divya', designation: 'Assistant Professor', slug: 'divya-vinjamuri-cse-ds' },
  { dept: 'AI / ML', name: 'Mr. V. S. Pavan Kumar', designation: 'Assistant Professor', slug: 'v-s-pavan-kumar-aiml' },
  { dept: 'ECE', name: 'Dr. T. Vijetha', designation: 'Associate Professor', slug: 'vijetha-tummala-ece' },
  { dept: 'EEE', name: 'Mr. P. Jithendar', designation: 'Assistant Professor', slug: 'p-jithendar-eee' },
  { dept: 'Mechanical', name: 'Dr. G. Chandra Mohan Reddy', designation: 'Associate Professor', slug: 'g-chandra-mohana-reddy-mechanical' },
  { dept: 'Freshman', name: 'Dr. P. Harika', designation: 'Associate Professor', slug: 'harika-patnala-hs' },
];

export default async function CompositionPage() {
  const faculty = await getAllFaculty();
  const photo = new Map(faculty.map((f) => [f.slug, f.image]));
  const build = (rows: Row[]): HodEntry[] =>
    rows.map((r) => ({ dept: r.dept, name: r.name, designation: r.designation, img: photo.get(r.slug) }));

  return (
    <>
      <PageHeader
        eyebrow="About MLRIT"
        title="Our"
        italic="Composition."
        dek="The Deans, Associate Deans and Heads of Department who lead MLR Institute of Technology."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Composition' }]}
        variant="green"
      />
      <AboutQuickNav active="/about/composition" />
      <CompositionView executive={build(EXECUTIVE)} incharge={build(INCHARGE)} />
    </>
  );
}
