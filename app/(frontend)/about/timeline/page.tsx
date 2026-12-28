import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import AboutQuickNav from '@/components/AboutQuickNav';
import MilestonesTimeline from '@/components/MilestonesTimeline';
import { getRows } from '@/lib/content/rows';
import { listFrom, text, asset } from '@/lib/content/lists';
import { DEFAULT_MILESTONES } from '@/lib/content/about-data';

export const metadata: Metadata = {
  title: 'Timeline — MLRIT',
  description: 'Two decades of MLRIT in milestones — from the foundation stone in 2005 to a nationally accredited institution.',
};

export default async function TimelinePage() {
  const items = listFrom(await getRows('about', 'timeline', 'milestones'), DEFAULT_MILESTONES)
    .map((m) => ({ y: text(m, 'year'), t: text(m, 'title'), d: text(m, 'description'), img: asset(m, 'image') }))
    .filter((m) => m.y || m.t);
  return (
    <>
      <PageHeader
        eyebrow="Timeline"
        title="Two decades in"
        italic="eight moments."
        dek="From the foundation stone in 2005 to a nationally accredited institution — the institutional milestones that shaped MLRIT."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Timeline' }]}
        variant="green"
      />
      <AboutQuickNav active="/about/timeline" />
      {items.length > 0 && <MilestonesTimeline items={items} />}
    </>
  );
}
