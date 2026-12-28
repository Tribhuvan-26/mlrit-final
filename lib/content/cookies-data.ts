import type { Row } from './lists';

// What the site sets in a visitor's browser. Kept next to the page's fallback
// and the seed migration so the admin starts out with exactly what is live.

export const DEFAULT_COOKIE_INTRO =
  'This website does not set cookies for visitors, and it does not use analytics, advertising or tracking cookies. The only cookie it sets is the one that keeps a staff member signed in to the content admin after they log in.';

export const DEFAULT_COOKIE_CLOSING =
  'Because the sign-in cookie is strictly necessary for staff to use the admin, no consent banner is shown. If cookies for any other purpose are ever added, this page will be updated first and consent will be asked before they are set.';

export const DEFAULT_COOKIES: readonly Row[] = [
  {
    id: 'payload-token',
    name: 'payload-token',
    purpose: 'Keeps a staff member signed in to the content admin (/admin). Set only after a successful login; never set for visitors.',
    duration: 'Up to 8 hours, or until sign-out',
    kind: 'Strictly necessary · first-party · HttpOnly · Secure · SameSite=Lax',
  },
];
