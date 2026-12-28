import assert from 'node:assert/strict';
import { test } from 'node:test';

import { INFO_PAGES, type InfoBlock } from '../info-pages';
import { applyContent } from './apply';
import { fieldsFrom } from './auto';
import { blockLabels, blocksToData, dataToBlocks } from './info-blocks';

test('every info page survives the trip through the admin form unchanged', () => {
  for (const [slug, { blocks }] of Object.entries(INFO_PAGES)) {
    const data = blocksToData(blocks);
    const saved = Object.fromEntries(fieldsFrom(data, blockLabels(blocks)).map((f) => [f.name, f.defaultItems ?? f.defaultValue]));
    assert.deepEqual(dataToBlocks(blocks, applyContent(data, saved)), blocks, slug);
  }
});

test('edited rows land in the blocks; added rows reuse the styling of existing ones', () => {
  const blocks: InfoBlock[] = [
    { kind: 'table', columns: ['A', 'B'], rows: [['1', '2']], fitMobile: true },
    { kind: 'button-group', items: [{ label: 'x', href: '/x', variant: 'outline', external: true }] },
    { kind: 'bullets', title: 'T', items: ['a'] },
  ];
  assert.deepEqual(
    dataToBlocks(blocks, {
      ...blocksToData(blocks),
      b1Rows: [{ c1: 'p', c2: 'q' }, { c1: 'r', c2: '' }],
      b2Items: [{ label: 'y', href: '/y' }, { label: 'z', href: '/z' }],
      b3Items: ['b', 'c'],
    }),
    [
      { kind: 'table', columns: ['A', 'B'], rows: [['p', 'q'], ['r', '']], fitMobile: true },
      {
        kind: 'button-group',
        items: [
          { label: 'y', href: '/y', variant: 'outline', external: true },
          { label: 'z', href: '/z', variant: 'outline', external: true },
        ],
      },
      { kind: 'bullets', title: 'T', items: ['b', 'c'] },
    ],
  );
});
