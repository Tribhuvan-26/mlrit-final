import assert from 'node:assert/strict';
import { test } from 'node:test';

import { NAV_PRIMARY } from '../nav';
import { menuFrom } from './menu';
import { SITE_MENU } from './pages/site-data';

const nav = (...args: Parameters<typeof menuFrom>) =>
  menuFrom(...args).map(({ blurb, image, caption, ...item }) => item);
const menu = (label: string, href = '') => ({ label, href, blurb: '', image: '', caption: '' });
const link = (menu: string, column: string, label: string, href: string, external = false) => ({ menu, column, label, href, external });

test('the bundled rows rebuild exactly the menu in lib/nav.ts', () => {
  assert.deepEqual(nav(SITE_MENU.menus, SITE_MENU.links), NAV_PRIMARY);
});

test('broken rows are skipped and an unknown menu is added at the end', () => {
  assert.deepEqual(
    nav(
      [menu('A', '/a'), menu(''), menu('Dead'), menu('Bad', 'http://')],
      [link('A', 'C', 'one', '/1'), link('New', '', 'x', 'https://x.in', true), link('A', 'C', '', '/2'), link('A', 'C', 'js', 'javascript:alert(1)')],
    ),
    [
      { label: 'A', href: '/a', cols: [{ heading: 'C', links: [{ label: 'one', href: '/1' }] }] },
      { label: 'New', cols: [{ heading: 'New', links: [{ label: 'x', href: 'https://x.in', external: true }] }] },
    ],
  );
});

test('a menu with nothing usable falls back to the bundled one', () => {
  assert.deepEqual(nav([menu('Dead')], []), NAV_PRIMARY);
  assert.deepEqual(nav([], []), NAV_PRIMARY);
});
