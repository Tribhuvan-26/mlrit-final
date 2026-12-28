import { cache } from 'react';

import { CLUBS, POSTER_GRADIENTS, type Club } from './clubs';
import { getPageData } from './content/page-data';
import { CLUBS_ACTIVITIES, CLUBS_EVENTS, CLUBS_LIST, CLUBS_MEMORIES } from './content/pages/clubs-data';

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** The web address wins; a bundled club left without one keeps its original, a new one uses its name. */
const slugOf = (row: { id: string; slug: string; name: string }) =>
  slugify(row.slug) || (CLUBS.some((c) => c.id === row.id) ? row.id : slugify(row.name));

/** Rebuilds the nested clubs from the flat lists the admin edits. */
export function groupClubs(
  list: typeof CLUBS_LIST,
  { activities }: typeof CLUBS_ACTIVITIES,
  { events }: typeof CLUBS_EVENTS,
  { memories }: typeof CLUBS_MEMORIES,
): Club[] {
  return list.clubs
    .filter((row) => row.name)
    .map((row) => {
      const id = slugOf(row);
      const mine = (r: { club: string }) => slugify(r.club) === id;
      return {
        id,
        name: row.name,
        shortName: row.shortName || row.name,
        category: row.category,
        description: row.description,
        image: row.image,
        hasDetailPage: row.hasPage,
        logo: row.logo || undefined,
        tagline: row.tagline || undefined,
        members: row.members || undefined,
        facultyCoordinator: row.facultyCoordinator || undefined,
        studentLead: row.studentLead || undefined,
        joinUrl: row.joinLink || undefined,
        instagramUrl: row.instagramLink || undefined,
        linkedinUrl: row.linkedinLink || undefined,
        about: row.what
          ? {
              what: row.what,
              why: row.why,
              recognition: row.recognition || undefined,
              activities: activities.filter(mine).map(({ title, description }) => ({ title, description })),
            }
          : undefined,
        events: events.filter(mine).map((e, i) => ({
          id: String(i),
          title: e.title,
          tag: e.tag || undefined,
          blurb: e.blurb,
          posterImage: e.poster || undefined,
          link: e.link || undefined,
          posterGradient: POSTER_GRADIENTS[i % POSTER_GRADIENTS.length],
        })),
        memoryLane: memories.filter((m) => mine(m) && m.image).map((m) => ({ src: m.image, alt: m.alt })),
      };
    });
}

export const getClubs = cache(async (): Promise<Club[]> =>
  groupClubs(
    ...(await Promise.all([
      getPageData('clubs/list', CLUBS_LIST),
      getPageData('clubs/activities', CLUBS_ACTIVITIES),
      getPageData('clubs/events', CLUBS_EVENTS),
      getPageData('clubs/memories', CLUBS_MEMORIES),
    ])),
  ),
);
