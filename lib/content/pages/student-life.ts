import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import { DISCOVER_MLR, FACILITIES, STUDENT_LIFE_OVERVIEW } from './student-life-data';
import { SPORTS } from './student-life-data-sports';

/** New sections, keyed `page/section`. */
export const STUDENT_LIFE_SECTIONS = {
  'student-life/sports': auto('Student life — Sports', '/student-life/sports', SPORTS, {
    heroVideo: 'Hero video',
    heroWords: 'Hero words (one word per row)',
    mottoLines: 'Motto (one line per row, the last is orange)',
    legacyParagraphs: 'Our Legacy paragraphs',
    sportsItalic: 'Sports heading, italic part',
    'sports.photo': 'Main photo',
    morePhotos: 'More photos of a sport',
    'morePhotos.sport': 'Sport (exactly as named in Sports)',
    viewPhotos: 'View photos label',
    galleryTitleEnd: 'Photo gallery title, after the sport name',
    quotaItalic: 'Quota heading, italic part',
    quotaDocs: 'Quota documents',
    docViewLabel: 'Document button: view',
    docDownloadLabel: 'Document button: download',
    trainersItalic: 'Trainers heading, italic part',
    accoladesItalic: 'Accolades heading, italic part',
    'accolades.photo': 'Photo (optional)',
    trophyAlt: 'Trophy image description',
    closingButtons: 'Closing buttons (the first is orange)',
    'closingButtons.href': 'Link',
  }),
  'student-life/facilities': auto('Student life — Facilities', '/student-life/facilities', FACILITIES, {
    exploreLabel: 'Label shown when hovering a card',
    galleryHint: 'Hint under the photo gallery',
    'facilities.tag': 'Small line above the title',
    'facilities.cover': 'Card photo (also first in the gallery)',
    photos: 'More photos of a facility',
    'photos.facility': 'Facility (exactly as titled in Facilities)',
  }),
  'student-life/discover-mlr': auto('Student life — Virtual tour', '/student-life/discover-mlr', DISCOVER_MLR, {
    headingItalic: 'Heading, italic part',
    errorText: 'Error text before the link',
    errorTextEnd: 'Error text after the link',
    locations: 'Tour locations',
    'locations.tab': 'Tab (locations with the same tab name are shown together)',
    'locations.embedUrl': 'Google Maps embed link (the src="..." address of the embed code)',
    'locations.iframeTitle': 'Description for screen readers',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const STUDENT_LIFE_EXTRA: Record<string, Extra> = {
  'student-life/overview': {
    data: STUDENT_LIFE_OVERVIEW,
    labels: {
      personImage: 'Hero person (transparent PNG)',
      personAlt: 'Hero person description',
      memoryPhotos: 'Memory lane photos',
      'memoryPhotos.alt': 'Description',
      welcomeJoiner: 'Word between "Welcome to Student Life" and the college name',
      engagementsAlt: 'Engagements image description',
    },
  },
};
