import assert from 'node:assert/strict';
import { test } from 'node:test';

import { applyContent } from './apply';
import { fieldsFrom, type AutoData } from './auto';
import { CONTENT_SECTIONS, type FieldConfig, type SectionConfig } from './sections';

/** What the CMS returns for a section nobody has saved: its field defaults. */
const unsaved = (fields: readonly FieldConfig[]) =>
  Object.fromEntries(fields.map((f) => [f.name, f.defaultItems ?? f.defaultValue]));
const roundTrip = (data: AutoData) => applyContent(data, unsaved(fieldsFrom(data)));

const SAMPLE = {
  title: 'Hello',
  image: '/images/a.jpg',
  tags: ['x', 'y'],
  cards: [
    { title: 'One', count: 3, live: true, points: ['a', 'b'], links: [{ label: 'L', href: '/l' }] },
    { title: 'Two', count: 4, live: false, points: [], links: [], note: 'only here' },
  ],
};

test('content survives the trip through the admin form unchanged', () => {
  assert.deepEqual(roundTrip(SAMPLE), SAMPLE);
});

test('a saved list replaces the bundled one; empty text and lists fall back', () => {
  const out = applyContent(SAMPLE, { title: ' ', tags: [], cards: [{ id: 'n', title: 'New', count: '7', live: 'Yes', points: 'p\n\nq ', links: 'A | /a\nB' }] });
  assert.equal(out.title, 'Hello');
  assert.deepEqual(out.tags, ['x', 'y']);
  assert.deepEqual(out.cards, [{ title: 'New', count: 7, live: true, points: ['p', 'q'], links: [{ label: 'A', href: '/a' }, { label: 'B' }] }]);
});

test('every page renders exactly its bundled content until someone edits it', () => {
  for (const [key, config] of Object.entries(CONTENT_SECTIONS) as [string, SectionConfig][]) {
    if (config.data) assert.deepEqual(roundTrip(config.data), config.data, key);
  }
});

test('field names are unique, not reserved, and short enough for Postgres', () => {
  const reserved = new Set(['id', 'itemId', 'createdAt', 'updatedAt', 'globalType', '_status', 'blockName']);
  const snake = (s: string) => s.replace(/([A-Z])/g, '_$1').toLowerCase();
  for (const [key, config] of Object.entries(CONTENT_SECTIONS) as [string, SectionConfig][]) {
    const names = config.fields.map((f) => f.name);
    assert.equal(new Set(names).size, names.length, `${key}: duplicate field name`);
    for (const field of config.data ? config.fields : []) {
      const columns = (field.itemFields ?? []).map((c) => (typeof c === 'string' ? c : c.name));
      for (const n of [field.name, ...columns]) assert.ok(/^[a-z][A-Za-z0-9]*$/.test(n) && !reserved.has(n), `${key}: bad name ${n}`);
      if (field.type === 'repeater') assert.ok(key.length + snake(field.name).length <= 45, `${key}.${field.name}: name too long`);
    }
  }
});
