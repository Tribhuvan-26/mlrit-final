import { asRepeaterItems, asText, type RepeaterItem } from './sections';
import { resolveAssetUrl } from '../cdn/url';

export type Row = RepeaterItem;

/**
 * One editable list on a page. The CMS list is the whole truth once it has rows
 * (deleting a row removes the item); the bundled list is only the fallback for a
 * list that was never filled in. Same rule as banners, circulars and downloads.
 */
export function listFrom(value: unknown, defaults: readonly Row[]): readonly Row[] {
  const saved = asRepeaterItems(value);
  return saved.length ? saved : defaults;
}

/** A text cell; falls back to `fallback` only when the cell is missing. */
export const text = (row: Row, key: string, fallback = '') => asText(row[key], fallback);

/** An image or file cell as a servable URL (S3 bucket links become site paths). */
export const asset = (row: Row, key: string) => resolveAssetUrl(asText(row[key]).trim()) ?? '';
