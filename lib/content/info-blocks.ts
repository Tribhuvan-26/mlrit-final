import type { InfoBlock } from '../info-pages';
import type { AutoData, AutoRow, Labels } from './auto';

/**
 * Info page blocks <-> flat editable content. Each piece of a block becomes one
 * field named after its position, e.g. `b3Title` and `b3Items` for block 3.
 * Which blocks a page has, and their icons and styling, stay in lib/info-pages.ts.
 */
type Props = Record<string, unknown>;

/** Styling and behaviour, never offered for editing. New rows reuse the existing rows' values in turn. */
const DESIGN = new Set(['kind', 'variant', 'icon', 'accent', 'width', 'height', 'fitMobile', 'external']);

const KIND: Record<InfoBlock['kind'], string> = {
  lead: 'Opening text',
  paragraph: 'Paragraph',
  figure: 'Picture',
  bullets: 'Bullet list',
  'bullet-groups': 'Bullet lists',
  'stat-grid': 'Figures',
  'stat-strip': 'Figures band',
  cards: 'Cards',
  'feature-cards': 'Cards',
  'numbered-cards': 'Numbered steps',
  'ranking-cards': 'Rankings',
  pillars: 'Two panels',
  leadership: 'Leadership messages',
  roster: 'People',
  chips: 'Tags',
  'pill-band': 'Labels over video',
  quote: 'Quote',
  cta: 'Button',
  heading: 'Heading',
  'brochure-card': 'Brochure',
  'button-group': 'Buttons',
  table: 'Table',
  timeline: 'Timeline',
};

const PART: Record<string, string> = {
  href: 'link', src: 'image', alt: 'image description', italic: 'title italic tail', eyebrow: 'small heading above',
  attribution: 'name', num: 'figure', sub: 'small text', body: 'text', tag: 'tag', y: 'year', t: 'title', d: 'text',
  columns: 'column headings',
};
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const part = (key: string) => PART[key] ?? key;
const fieldName = (index: number, key: string) => `b${index + 1}${capital(key)}`;

const contentKeys = (block: InfoBlock) =>
  Object.entries(block).filter(([key, value]) => !DESIGN.has(key) && value !== undefined) as [string, string | unknown[]][];

const without = (row: Props) =>
  Object.fromEntries(Object.entries(row).filter(([key, value]) => !DESIGN.has(key) && value !== undefined));
const design = (row: Props) =>
  Object.fromEntries(Object.entries(row).filter(([key, value]) => DESIGN.has(key) && value !== undefined));

export function blocksToData(blocks: readonly InfoBlock[]): AutoData {
  const data: Record<string, AutoData[string]> = {};
  blocks.forEach((block, i) => {
    for (const [key, value] of contentKeys(block)) {
      const name = fieldName(i, key);
      if (typeof value === 'string') data[name] = value;
      else if (block.kind === 'table' && key === 'rows') {
        data[name] = block.rows.map((row) => Object.fromEntries(row.map((cell, c) => [`c${c + 1}`, cell])));
      } else {
        data[name] = value.map((row) => (typeof row === 'string' ? row : without(row as Props))) as string[] | AutoRow[];
      }
    }
  });
  return data;
}

/** The inverse: `data` in the shape blocksToData(blocks) gives, put back into the blocks. */
export function dataToBlocks(blocks: readonly InfoBlock[], data: AutoData): InfoBlock[] {
  return blocks.map((block, i) => {
    const out: Props = { ...block };
    for (const [key, original] of contentKeys(block)) {
      const value = data[fieldName(i, key)];
      if (value === undefined) continue;
      if (typeof value === 'string') out[key] = value;
      else if (block.kind === 'table' && key === 'rows') {
        const columns = Math.max(0, ...block.rows.map((r) => r.length));
        out[key] = (value as AutoRow[]).map((row) => Array.from({ length: columns }, (_, c) => row[`c${c + 1}`] ?? ''));
      } else {
        const rows = original as (string | Props)[];
        out[key] = (value as (string | AutoRow)[]).map((row, r) => {
          const like = rows[r % rows.length];
          return typeof row === 'string' || typeof like === 'string' ? row : { ...design(like), ...row };
        });
      }
    }
    return out as InfoBlock;
  });
}

/** Admin labels: "3. Bullet list, Documents required — items". The number is the block's place on the page. */
export function blockLabels(blocks: readonly InfoBlock[]): Labels {
  const labels: Record<string, string> = {};
  let heading = '';
  blocks.forEach((block, i) => {
    const own = 'title' in block && block.title ? [block.title, 'italic' in block ? block.italic : ''].filter(Boolean).join(' ') : '';
    if (block.kind === 'heading') heading = own;
    const about = own || heading;
    const keys = contentKeys(block);
    for (const [key, value] of keys) {
      const name = fieldName(i, key);
      labels[name] = `${i + 1}. ${KIND[block.kind]}${about ? `, ${about}` : ''}${keys.length > 1 ? ` — ${part(key)}` : ''}`;
      if (typeof value === 'string') continue;
      if (block.kind === 'table' && key === 'rows') {
        block.columns.forEach((column, c) => { labels[`${name}.c${c + 1}`] = column; });
      } else {
        for (const column of new Set(value.flatMap((row) => (typeof row === 'string' ? [] : Object.keys(row as Props))))) {
          labels[`${name}.${column}`] = capital(part(column));
        }
      }
    }
  });
  return labels;
}
