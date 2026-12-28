/** The clubs directory, and the page every club without its own design gets. */
import { CLUBS } from '../../clubs';

/** Clubs whose page is a design of its own, edited under Clubs → APEX, CAME, ... */
const OWN_PAGE = ['apex', 'came', 'cie', 'code', 'ewb', 'robotics', 'scope'];
const shared = CLUBS.filter((c) => !OWN_PAGE.includes(c.id));

export const CLUBS_LIST = {
  clubs: CLUBS.map((c) => {
    // Page details are left blank where they would not be shown anywhere.
    const page = shared.includes(c) ? c : undefined;
    return {
      id: c.id,
      slug: c.id,
      name: c.name,
      shortName: c.shortName,
      category: c.category as string,
      description: c.description,
      image: c.image,
      hasPage: !!c.hasDetailPage,
      logo: page?.logo ?? '',
      tagline: page?.tagline ?? '',
      members: page?.members ?? '',
      facultyCoordinator: page?.facultyCoordinator ?? '',
      studentLead: page?.studentLead ?? '',
      what: page?.about?.what ?? '',
      why: page?.about?.why ?? '',
      recognition: page?.about?.recognition ?? '',
      joinLink: page?.joinUrl ?? '',
      instagramLink: page?.instagramUrl ?? '',
      linkedinLink: page?.linkedinUrl ?? '',
    };
  }),
};

export const CLUBS_ACTIVITIES = {
  activities: shared.flatMap((c) =>
    (c.about?.activities ?? []).map(({ title, description }) => ({ club: c.id, title, description })),
  ),
};

export const CLUBS_EVENTS = {
  events: shared.flatMap((c) =>
    (c.events ?? []).map((e) => ({
      club: c.id,
      title: e.title,
      tag: e.tag ?? '',
      blurb: e.blurb,
      poster: e.posterImage ?? '',
      link: e.link ?? '',
    })),
  ),
};

export const CLUBS_MEMORIES = {
  memories: shared.flatMap((c) => (c.memoryLane ?? []).map(({ src, alt }) => ({ club: c.id, image: src, alt }))),
};

export const CLUBS_INDEX = {
  heroEyebrow: 'Chapter 04 · Campus',
  heroHeading: 'The clubs of',
  heroHeadingMuted: 'MLRIT.',
  heroText:
    'Fourteen student-led communities on the Dundigal campus. Technical, cultural, sport, department, service — every branch and every corner has a room to walk into.',
  stats: [
    { value: '14', label: 'Clubs' },
    { value: '05', label: 'Categories' },
    { value: '04', label: 'Chapter' },
  ],
  wallCount: 'The wall · {shown} of {total}',
  wallHeading: 'Pick a room to walk into.',
  allLabel: 'All',
  exploreClubLabel: 'Explore club',
  closingEyebrow: 'Your turn',
  closingHeading: 'Find your people.',
  closingText:
    'Walk into any meeting. Bring your curiosity. First year or final year, any branch — the door is open.',
  closingButton: 'Explore student life',
  closingLink: '/student-life',
};

/** Wording shared by every club page of the common design; {club} becomes the short name. */
export const CLUBS_DETAIL = {
  allClubsLabel: 'All Clubs & Societies',
  titleWord: 'Club',
  membersWord: 'members',
  aboutEyebrow: 'About the club',
  plainAboutHeading: 'About the club',
  whatHeading: 'What is {club}?',
  whyHeading: 'Why {club}?',
  activitiesHeading: 'What do they do?',
  recognitionHeading: 'Achievements & recognition',
  eventsEyebrow: 'Event posters',
  eventsHeading: 'On the',
  eventsHeadingAccent: 'floor',
  eventsNote: 'Hover a poster for details, or click through to the real recap.',
  eventsNoteNoPosters:
    'Placeholder artwork for now — hover a poster for details, or click through to the real recap.',
  eventsNoteNoLinks:
    'Sample posters for now — real event artwork drops in here soon. Hover a poster for details.',
  viewPostLabel: 'View post',
  samplePosterLabel: 'Sample poster',
  viewInstagramLabel: 'View on Instagram',
  memoryEyebrow: 'Memory lane',
  memoryHeading: 'Moments from',
  closingHeading: 'Want in?',
  closingHeadingAccent: 'Reach out to {club}.',
  closingText: 'Drop by a session, follow the club on campus, or ask your student coordinator how to join.',
  joinLabel: 'Join {club}',
  exploreLabel: 'Explore student life',
  exploreLink: '/student-life',
};
