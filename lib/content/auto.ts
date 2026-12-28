// Types only: sections.ts loads this file while it is itself still loading.
import type { RepeaterItem } from './values';
import type { FieldConfig, RepeaterItemField, SectionConfig } from './sections';

/**
 * Turns a page's bundled content into an admin form, and the saved form back
 * into content of the same shape.
 *
 * A page keeps its copy in one plain object. `auto()` derives the Payload
 * fields from it, so the object is the only place the default copy exists, and
 * `applyContent()` (apply.ts) lays what was saved over it. Text left empty and lists never
 * filled in fall back to the object; a list with rows is the whole truth.
 *
 * What a value becomes in the admin:
 *   'text'                    one text box (a big one when long)
 *   '/images/a.jpg', .mp4, .pdf   an image, video or PDF slot
 *   ['a', 'b']                a list with one text per row
 *   [{ title, items: [] }]    a list with one column per key; a nested list is
 *                             a text box with one entry per line, and a nested
 *                             list of objects has its values separated by " | "
 */
export type Scalar = string | number | boolean;
export type Nested = readonly string[] | readonly { readonly [k: string]: string | undefined }[];
export type AutoRow = { readonly [column: string]: Scalar | Nested | undefined };
export type AutoData = { readonly [field: string]: string | readonly string[] | readonly AutoRow[] };
export type Labels = Readonly<Record<string, string>>;

const LONG = 80;
const MEDIA: [RegExp, 'image' | 'video' | 'document'][] = [
  [/^(\/|https?:)\S.*\.(jpe?g|png|webp|avif|svg|gif)$/i, 'image'],
  [/^(\/|https?:)\S.*\.(mp4|webm|mov)$/i, 'video'],
  [/^(\/|https?:)\S.*\.pdf$/i, 'document'],
];
export const mediaType = (values: readonly string[]) => {
  const filled = values.filter(Boolean);
  return filled.length ? MEDIA.find(([re]) => filled.every((v) => re.test(v)))?.[1] : undefined;
};
const isLong = (values: readonly string[]) => values.some((v) => v.length > LONG || v.includes('\n'));

/** heroTitle -> "Hero title" */
const humanize = (name: string): string => {
  const words = name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const isStrings = (list: readonly unknown[]): list is readonly string[] => list.every((v) => typeof v === 'string');
export const cellsOf = (rows: readonly AutoRow[], column: string) => rows.map((r) => r[column]).filter((v) => v !== undefined);
export const columnsOf = (rows: readonly AutoRow[]) => [...new Set(rows.flatMap((r) => Object.keys(r)))].filter((c) => c !== 'id');
export const nestedKeys = (cells: readonly unknown[]): string[] => [
  ...new Set((cells as Nested[]).flatMap((list) => list.flatMap((v) => (typeof v === 'string' ? [] : Object.keys(v))))),
];

function columnFrom(rows: readonly AutoRow[], name: string, label: string): RepeaterItemField {
  const cells = cellsOf(rows, name);
  if (cells.some(Array.isArray)) {
    const keys = nestedKeys(cells);
    return { name, label: `${label} (one per line${keys.length ? `: ${keys.join(' | ')}` : ''})`, multiline: true };
  }
  if (cells.length && cells.every((v) => typeof v === 'number')) return { name, label, type: 'number' };
  if (cells.length && cells.every((v) => typeof v === 'boolean')) return { name, label: `${label} (Yes or No)` };
  const texts = cells.map(String);
  const type = mediaType(texts);
  return type ? { name, label, type } : { name, label, multiline: isLong(texts) };
}

const encodeCell = (value: Scalar | Nested | undefined): string | number | undefined => {
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (!Array.isArray(value)) return value as string | number | undefined;
  const keys = nestedKeys([value]);
  return value.map((v) => (typeof v === 'string' ? v : keys.map((k) => v[k] ?? '').join(' | '))).join('\n');
};

const defaultRows = (list: readonly string[] | readonly AutoRow[]): RepeaterItem[] =>
  (list as readonly (string | AutoRow)[]).map((row, i) => {
    if (typeof row === 'string') return { id: String(i + 1), text: row };
    const out: RepeaterItem = { id: typeof row.id === 'string' ? row.id : String(i + 1) };
    for (const [k, v] of Object.entries(row)) if (k !== 'id') out[k] = encodeCell(v);
    return out;
  });

/** Labels are optional: `field` or `field.column`, otherwise made from the key. */
export function fieldsFrom(data: AutoData, labels: Labels = {}): FieldConfig[] {
  return Object.entries(data).map(([name, value]): FieldConfig => {
    const label = labels[name] ?? humanize(name);
    if (typeof value === 'string') {
      return { name, label, type: mediaType([value]) ?? (isLong([value]) ? 'multiline' : 'text'), defaultValue: value };
    }
    const itemFields = isStrings(value)
      ? [{ name: 'text', label: labels[`${name}.text`] ?? 'Text', ...(mediaType(value) ? { type: mediaType(value) } : { multiline: isLong(value) }) }]
      : columnsOf(value).map((c) => columnFrom(value, c, labels[`${name}.${c}`] ?? humanize(c)));
    return { name, label, type: 'repeater', itemFields, defaultItems: defaultRows(value) };
  });
}

export const auto = (label: string, previewPath: string, data: AutoData, labels?: Labels): SectionConfig => ({
  label,
  previewPath,
  data,
  fields: fieldsFrom(data, labels),
});

/** Content added to a section already declared in sections.ts. */
export type Extra = { readonly data: AutoData; readonly labels?: Labels };
