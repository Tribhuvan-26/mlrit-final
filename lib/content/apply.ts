import { resolveAssetUrl } from '../cdn/url';
import { cellsOf, columnsOf, isStrings, mediaType, nestedKeys, type AutoData, type AutoRow, type Nested, type Scalar } from './auto';
import { asRepeaterItems, asText } from './sections';

const media = (value: string): string => resolveAssetUrl(value) ?? value;

function decodeCell(rows: readonly AutoRow[], column: string, raw: unknown): Scalar | Nested | undefined {
  const cells = cellsOf(rows, column);
  const required = cells.length === rows.length;
  if (cells.some(Array.isArray)) {
    const entries = asText(raw).split('\n').map((l) => l.trim()).filter(Boolean);
    if (!entries.length && !required) return undefined;
    const keys = nestedKeys(cells);
    if (!keys.length) return entries;
    return entries.map((line) => {
      const parts = line.split('|').map((p) => p.trim());
      return Object.fromEntries(keys.map((k, i) => [k, parts[i] ?? '']).filter(([, v], i) => v || i === 0));
    });
  }
  if (cells.length && cells.every((v) => typeof v === 'number')) {
    const n = raw === undefined || raw === '' ? NaN : Number(raw);
    return Number.isFinite(n) ? n : required ? 0 : undefined;
  }
  const value = typeof raw === 'number' ? String(raw) : asText(raw);
  if (cells.length && cells.every((v) => typeof v === 'boolean')) return /^(yes|true|1)$/i.test(value) || (required ? false : undefined);
  if (!value) return required ? '' : undefined;
  return mediaType(cells.map(String)) ? media(value) : value;
}

/** What was saved, laid over the bundled content. Same shape in and out. */
export function applyContent<T extends AutoData>(data: T, content: Record<string, unknown>): T {
  const out: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      const saved = asText(content[name], value);
      out[name] = mediaType([value]) ? media(saved) : saved;
      continue;
    }
    const saved = asRepeaterItems(content[name]);
    if (!saved.length) {
      out[name] = value;
    } else if (isStrings(value)) {
      out[name] = saved.map((r) => (mediaType(value) ? media(asText(r.text)) : asText(r.text))).filter(Boolean);
    } else {
      const withId = value.some((r) => 'id' in r);
      out[name] = saved.map((row) => {
        const item: Record<string, unknown> = withId ? { id: row.id } : {};
        for (const column of columnsOf(value)) {
          const cell = decodeCell(value, column, row[column]);
          if (cell !== undefined) item[column] = cell;
        }
        return item;
      });
    }
  }
  return out as T;
}
