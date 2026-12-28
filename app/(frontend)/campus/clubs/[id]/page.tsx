import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getClubs } from '@/lib/clubs-store';
import { getPageData } from '@/lib/content/page-data';
import { CLUBS_DETAIL } from '@/lib/content/pages/clubs-data';
import ClubDetail from '@/components/sections/ClubDetail';

// These clubs have a page of their own in the folder next to this one. Generating
// them here too makes both write the same file, and the build keeps either one.
const OWN_PAGE = new Set(['apex', 'came', 'cie', 'code', 'ewb', 'robotics', 'scope']);

const findClub = async (id: string) => (await getClubs()).find((c) => c.id === id && c.hasDetailPage);

export async function generateStaticParams() {
  return (await getClubs()).filter((c) => c.hasDetailPage && !OWN_PAGE.has(c.id)).map(({ id }) => ({ id }));
}

export async function generateMetadata(
  props: {
    params: Promise<{ id: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const club = await findClub(params.id);
  if (!club) return { title: 'Club — MLRIT' };
  return {
    title: `${club.name} | Clubs & Societies — MLRIT`,
    description: club.description,
  };
}

export default async function ClubPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const club = await findClub(params.id);
  if (!club) notFound();
  return <ClubDetail club={club} content={await getPageData('clubs/detail', CLUBS_DETAIL)} />;
}
