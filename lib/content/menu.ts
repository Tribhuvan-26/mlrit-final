import type { NavItem } from '../nav';
import { SITE_MENU } from './pages/site-data';

export type MenuItem = NavItem & { blurb: string; image: string; caption: string };

type MenuRow = (typeof SITE_MENU)['menus'][number];
type LinkRow = (typeof SITE_MENU)['links'][number];

/** A typed-in link the browser can open; anything else is left out of the page. */
export function isLink(href: string): boolean {
  if (!href) return false;
  try {
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(new URL(href, 'https://mlrit.ac.in').protocol);
  } catch {
    return false;
  }
}

/** Rows collected under the value `keyOf` gives, in order of first appearance. */
export function groupRows<T>(rows: readonly T[], keyOf: (row: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const row of rows) {
    const key = keyOf(row);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(row);
  }
  return [...groups];
}

/**
 * The menu from its two flat lists. Rows without a label or a usable link are
 * skipped, as is an item left with nothing to open; links naming an unknown
 * menu get one of their own at the end. Never empty: falls back to the bundled menu.
 */
export function menuFrom(menus: readonly MenuRow[], links: readonly LinkRow[]): MenuItem[] {
  const byMenu = new Map(groupRows(links.filter((l) => l.menu && l.label && isLink(l.href)), (l) => l.menu));
  const rows = new Map(menus.filter((m) => m.label).map((m) => [m.label, m]));

  const items = [...new Set([...rows.keys(), ...byMenu.keys()])].map((label): MenuItem => {
    const row = rows.get(label);
    const own = byMenu.get(label);
    return {
      label,
      ...(row && isLink(row.href) && { href: row.href }),
      ...(own && {
        cols: groupRows(own, (l) => l.column || label).map(([heading, list]) => ({
          heading,
          links: list.map((l) => ({ label: l.label, href: l.href, ...(l.external && { external: true }) })),
        })),
      }),
      blurb: row?.blurb ?? '',
      image: row?.image || '/images/campus/SBS_1131.JPG',
      caption: row?.caption || label,
    };
  }).filter((item) => item.href || item.cols);

  return items.length ? items : menuFrom(SITE_MENU.menus, SITE_MENU.links);
}
