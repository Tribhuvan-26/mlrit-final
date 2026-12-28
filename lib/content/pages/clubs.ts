import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import { CLUBS_ACTIVITIES, CLUBS_DETAIL, CLUBS_EVENTS, CLUBS_INDEX, CLUBS_LIST, CLUBS_MEMORIES } from './clubs-data';
import { CIE } from './clubs-data-cie';
import { APEX, CAME, CODE, EWB, SCOPE } from './clubs-data-pages';
import { ROBOTICS } from './clubs-data-robotics';

const CLUB_COLUMN = 'Club (its web address from the Club list, e.g. aws-sbg)';

/** The five animated club pages share one layout, so they share one set of labels. */
const PAGE_LABELS = {
  heroVideo: 'Background video',
  heroTag: 'Hero: line at the top right',
  bookMark: 'Flip book: small mark',
  coverTitle: 'Flip book: cover title',
  coverText: 'Flip book: cover text',
  domains: 'Flip book: pages',
  'domains.sub': 'Small line below the text',
  howEyebrow: 'Flip book: small heading',
  howHeading: 'Flip book: heading',
  openHint: 'Flip book: open hint',
  prevHint: 'Flip book: previous hint',
  nextHint: 'Flip book: next hint',
  closeHint: 'Flip book: close hint',
  'collection.count': 'Type of event',
};

/** New sections, keyed `page/section`. */
export const CLUBS_SECTIONS = {
  'clubs/index': auto('Clubs — All clubs page', '/campus/clubs', CLUBS_INDEX, {
    wallCount: 'Club wall: count line ({shown} and {total} are filled in)',
  }),
  'clubs/list': auto('Clubs — Club list', '/campus/clubs', CLUBS_LIST, {
    'clubs.slug': 'Web address (the last part of /campus/clubs/...)',
    'clubs.hasPage': 'Has its own page',
    'clubs.members': 'Number of members',
    'clubs.what': 'What is the club?',
    'clubs.why': 'Why the club?',
    'clubs.recognition': 'Achievements and recognition',
    'clubs.joinLink': 'Join link',
  }),
  'clubs/activities': auto('Clubs — Club activities', '/campus/clubs', CLUBS_ACTIVITIES, { 'activities.club': CLUB_COLUMN }),
  'clubs/events': auto('Clubs — Club events', '/campus/clubs', CLUBS_EVENTS, {
    'events.club': CLUB_COLUMN,
    'events.blurb': 'Description',
  }),
  'clubs/memories': auto('Clubs — Club photos', '/campus/clubs', CLUBS_MEMORIES, {
    'memories.club': CLUB_COLUMN,
    'memories.alt': 'Photo description',
  }),
  'clubs/detail': auto('Clubs — Wording on club pages', '/campus/clubs/aws-sbg', CLUBS_DETAIL, {
    titleWord: 'Word after the club name in the title',
    whatHeading: 'What heading ({club} becomes the club name)',
    whyHeading: 'Why heading ({club} becomes the club name)',
    closingHeadingAccent: 'Closing heading, second part ({club} becomes the club name)',
    joinLabel: 'Join button ({club} becomes the club name)',
    eventsNoteNoPosters: 'Events note when there are no posters',
    eventsNoteNoLinks: 'Events note when there are no posters or links',
    exploreLabel: 'Button when the club has no join link',
    exploreLink: 'Link when the club has no join link',
  }),
  'clubs/apex': auto('Clubs — APEX', '/campus/clubs/apex', APEX, PAGE_LABELS),
  'clubs/came': auto('Clubs — CAME', '/campus/clubs/came', CAME, PAGE_LABELS),
  'clubs/code': auto('Clubs — CODE', '/campus/clubs/code', CODE, PAGE_LABELS),
  'clubs/ewb': auto('Clubs — EWB', '/campus/clubs/ewb', EWB, PAGE_LABELS),
  'clubs/scope': auto('Clubs — SCOPE', '/campus/clubs/scope', SCOPE, PAGE_LABELS),
  'clubs/cie': auto('Clubs — CIE', '/campus/clubs/cie', CIE, { bandImage: 'Photo band: image', bandLabel: 'Photo band: label', bandQuote: 'Photo band: quote' }),
  'clubs/robotics': auto('Clubs — Robotics', '/campus/clubs/robotics', ROBOTICS, {
    'memories.alt': 'Photo description',
    'memories.caption': 'Caption (second line is shown in gold)',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const CLUBS_EXTRA: Record<string, Extra> = {};
