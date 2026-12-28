import { auto, type Extra } from '../auto';
import type { SectionConfig } from '../sections';
import { SITE_CHATBOT, SITE_COOKIES, SITE_FOOTER, SITE_MENU, SITE_NOT_FOUND, SITE_SEARCH, SITE_SIDE_BUTTONS } from './site-data';
import {
  HOME_ACHIEVEMENTS,
  HOME_EVENTS,
  HOME_HERO,
  HOME_PLACEMENTS,
  HOME_PROGRAMS,
  HOME_STATS,
  HOME_TESTIMONIALS,
  HOME_WHY,
} from './site-data-home';

const EXTERNAL = 'Opens in new tab';

/** New sections, keyed `page/section`. */
export const SITE_SECTIONS = {
  'site/menu': auto('Site — Header and menu', '/', SITE_MENU, {
    menus: 'Top-level menu items, in order',
    'menus.href': 'Link (optional when the item has a dropdown)',
    'menus.blurb': 'Dropdown panel: text',
    'menus.image': 'Dropdown panel: photo',
    'menus.caption': 'Dropdown panel: photo caption',
    links: 'Dropdown links, one row per link',
    'links.menu': 'Menu item it belongs to (same text as above)',
    'links.column': 'Column heading',
    'links.href': 'Link',
    'links.external': EXTERNAL,
    contactLabel: 'Contact button',
    contactHref: 'Contact button link',
    contactLabelMobile: 'Contact button in the mobile menu',
    chroniclesLabel: 'Chronicles button',
    chroniclesHref: 'Chronicles button link',
    chroniclesBadge: 'Chronicles button badge',
    exploreLabel: 'Dropdown panel: word before the menu name ("Explore Admissions")',
    photoTag: 'Dropdown panel: small text on the photo',
    mobileTitle: 'Mobile menu title',
    clubLabel: 'Word in the club badge',
    clubs: 'Club badges shown in the header on club pages',
    'clubs.slug': 'Club page (last part of its address, do not change)',
    'clubs.initials': 'Text shown when there is no logo',
    quickNavTitle: 'Title of the side menu on inner pages',
  }),
  'site/side-buttons': auto('Site — Side buttons', '/', SITE_SIDE_BUTTONS, {
    brochureLabel: 'Brochure tab',
    brochureFileName: 'File name the brochure downloads as',
    resourcesLabel: 'Resources tab',
    popupTitle: 'Pop-up title',
    popupNote: 'Pop-up small text',
    links: 'Pop-up links',
    'links.href': 'Link (leave empty to open the second pop-up)',
    'links.external': EXTERNAL,
    subPopupTitle: 'Second pop-up: title',
    subPopupLinks: 'Second pop-up: links',
    'subPopupLinks.note': 'Small text',
    'subPopupLinks.href': 'Link',
  }),
  'site/chatbot': auto('Site — Chatbot', '/', SITE_CHATBOT, {
    greeting: 'Greeting (**bold** supported)',
    questions: 'Suggested questions',
    disclaimer: 'Small print under the text box',
    shortcutLead: 'Small print before the Ctrl+/ shortcut',
    shortcutTail: 'Small print after the Ctrl+/ shortcut',
    unavailable: 'Message when the assistant is offline',
    quickLinks: 'Links shown under an answer, by topic',
    'quickLinks.topic': 'Topic (departments, location, admissions, academics, placements or chronicles)',
    'quickLinks.href': 'Link (leave empty for the brochure)',
    pageButtons: 'Main button under an answer, by topic',
    viewPrefix: 'Main button for any other topic: word before its name',
    viewPage: 'Main button when there is no topic',
    viewDepartment: 'Department button',
    viewFaculty: 'Faculty profile button',
    facultyLabel: 'Department faculty button',
    labsLabel: 'Department laboratories button',
  }),
  'site/search': auto('Site — Search', '/', SITE_SEARCH, {
    placeholder: 'Text in the empty search box',
    filterDepartments: 'Filter departments',
    resultSingular: 'Word after the count, one result',
    resultPlural: 'Word after the count, several results',
    emptyTitle: 'No results: title',
    emptyText: 'No results: text before the search words',
    tipLead: 'Keyboard tip: start',
    tipNavigate: 'Keyboard tip: after the arrow keys',
    tipOpen: 'Keyboard tip: after Enter',
    tipClose: 'Keyboard tip: after Esc',
  }),
  'site/not-found': auto('Site — Page not found', '/departments/not-found', SITE_NOT_FOUND, {
    code: 'Small heading',
    buttonHref: 'Button link',
  }),
} as const satisfies Record<string, SectionConfig>;

/** Content added to a section already declared in sections.ts. */
export const SITE_EXTRA: Record<string, Extra> = {
  'site/footer': {
    data: SITE_FOOTER,
    labels: {
      usefulTitle: 'Useful links title',
      usefulLinks: 'Useful links, one row per link',
      'usefulLinks.group': 'Group it belongs to',
      'usefulLinks.href': 'Link',
      'usefulLinks.external': EXTERNAL,
      backToTop: 'Back to top button',
      cookiesLabel: 'Cookie policy link text',
      cookiesHref: 'Cookie policy link',
    },
  },
  'site/cookies': { data: SITE_COOKIES, labels: { durationLabel: 'Label before how long it lasts', kindLabel: 'Label before the type' } },
  'home/hero': {
    data: HOME_HERO,
    labels: {
      primaryLabel: 'Orange button',
      primaryHref: 'Orange button link',
      secondaryLabel: 'Underlined link text',
      secondaryHref: 'Underlined link',
    },
  },
  'home/stats': { data: HOME_STATS, labels: { ghostNumber: 'Large faint number in the background' } },
  'home/achievements': {
    data: HOME_ACHIEVEMENTS,
    labels: { emblem: 'Emblem in the centre of the ring', emblemLabel: 'Text under the emblem' },
  },
  'home/programs': {
    data: HOME_PROGRAMS,
    labels: { ugTab: 'Undergraduate tab', pgTab: 'Postgraduate tab', exploreLabel: 'Link text on each card' },
  },
  'home/why-mlrit': {
    data: HOME_WHY,
    labels: {
      buttonHref: 'Button link',
      phoneNoteMobile: 'Phone note (mobile)',
      phoneHref: 'Phone link (tel:+91…)',
      cardEyebrow: 'Video card: small heading',
      cardTitle: 'Video card: title',
      cardText: 'Video card: text',
      cardCaption: 'Caption under the video card',
    },
  },
  'home/testimonials': {
    data: HOME_TESTIMONIALS,
    labels: { socialLinks: 'Social links of each person', 'socialLinks.name': 'Name (same as in the clips list)' },
  },
  'home/events': { data: HOME_EVENTS, labels: { signature: 'Label at the top left' } },
  'home/placements': {
    data: HOME_PLACEMENTS,
    labels: {
      featuredNote: 'Featured note (**bold** supported)',
      buttonHref: 'Button link',
      partnersTitle: 'Title above the company logos',
    },
  },
};
