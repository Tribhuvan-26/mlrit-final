/**
 * Reading saved values. Kept apart from sections.ts, which holds every page's
 * default copy: client components import from here so that copy is not shipped
 * to the browser.
 */

/**
 * One gallery entry. `id` is minted client-side on add and never changes, so it
 * survives reordering and is safe as a React key; `key` is the storage key (or,
 * briefly, a local object URL while the upload is in flight).
 */
export type GalleryItem = {
  id: string;
  key: string;
  name?: string;
  title?: string;
  linkUrl?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
  /** Extra columns declared by the field's itemFields, text or media keys. */
  [column: string]: string | number | boolean | undefined;
};

/**
 * One repeater row. `id` is minted client-side on add and never changes, so it
 * survives reordering and is safe as a React key; every other key is a column
 * declared by the field's itemFields.
 *
 * Number columns are stored as numbers, but a row that has been through a
 * text input can hold the string form — consumers coerce rather than trust.
 */
export type RepeaterItem = {
  id: string;
  [column: string]: string | number | undefined;
};

/** Narrows an unknown stored value to repeater rows, discarding malformed ones. */
export const asRepeaterItems = (value: unknown): RepeaterItem[] => {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is RepeaterItem =>
      typeof item === 'object' &&
      item !== null &&
      !Array.isArray(item) &&
      typeof (item as RepeaterItem).id === 'string'
  );
};

/**
 * A repeater column read as a number, for the counter targets.
 *
 * Accepts the number itself and the string an <input type="number"> produces;
 * anything unusable yields the fallback so a half-typed row renders the
 * component's own value rather than NaN.
 *
 * Blank is checked before parsing, and that is the whole point: Number('') is
 * 0, and 0 is finite, so an absent or empty value used to sail through as a
 * legitimate zero and the fallback never ran. That is how a headline figure
 * with nothing saved rendered as "0 LPA".
 */
export const asNumber = (value: unknown, fallback: number): number => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback;

  const text = String(value ?? '').trim();
  if (text === '') return fallback;

  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** A repeater column read as a trimmed string. */
export const asText = (value: unknown, fallback = ''): string =>
  typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback;

/** Narrows an unknown stored value to gallery items, discarding malformed ones. */
export const asGalleryItems = (value: unknown): GalleryItem[] => {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is GalleryItem =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as GalleryItem).id === 'string' &&
      typeof (item as GalleryItem).key === 'string'
  );
};
