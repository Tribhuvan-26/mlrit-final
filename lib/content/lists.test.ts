import assert from 'node:assert/strict';
import { test } from 'node:test';

import { listFrom, text } from './lists';

const defaults = [{ id: 'a', title: 'Default' }];

test('an empty or missing list falls back to the bundled defaults', () => {
  assert.equal(listFrom(undefined, defaults), defaults);
  assert.equal(listFrom([], defaults), defaults);
});

test('a saved list replaces the defaults entirely', () => {
  const rows = listFrom([{ id: 'x', title: 'Saved' }], defaults);
  assert.equal(rows.length, 1);
  assert.equal(text(rows[0], 'title'), 'Saved');
});
