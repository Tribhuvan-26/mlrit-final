import PageHeader from '@/components/PageHeader';
import AboutQuickNav from '@/components/AboutQuickNav';
import LeadershipCards from '@/components/LeadershipCards';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/sections';
import { listFrom, text, asset } from '@/lib/content/lists';
import { DEFAULT_LEADERS } from '@/lib/content/about-data';

export default async function LegacyPage() {
  const row = await getSection('about', 'legacy').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const leaders = listFrom(c.leaders, DEFAULT_LEADERS).map((l) => ({
    tag: text(l, 'tag'), name: text(l, 'name'), role: text(l, 'role'),
    img: asset(l, 'image'), message: text(l, 'message'), accent: text(l, 'accent') || '#01741f',
  })).filter((l) => l.name);
  const copy = {
    eyebrow: asText(c.eyebrow, 'People'),
    titleLead: asText(c.titleLead, 'Leadership and'),
    titleAccent: asText(c.titleAccent, 'governance.'),
    intro: asText(c.intro, 'Meet the people who founded, lead and shape MLR Institute of Technology.'),
  };
  return (
    <>
      <PageHeader
        eyebrow="Legacy"
        title="Founding"
        italic="voices."
        dek="Messages from the Founder and Chairman of MLRIT — the vision and values that have guided the institution since 2005."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Legacy' }]}
        variant="green"
      />
      <AboutQuickNav active="/about/legacy" />

      {/* Founder & Chairman messages */}
      <LeadershipCards leaders={leaders} copy={copy} />
    </>
  );
}
