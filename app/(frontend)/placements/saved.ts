import { getRows } from '@/lib/content/rows';
import { asText } from '@/lib/content/values';
import { type Mou, MOUS, PLACEMENT_HIGHLIGHTS } from '@/lib/placements';

/** The MoU list, shared by /placements/mous and /placements/recruiters. */
export async function getMous(): Promise<Mou[]> {
  const saved = await getRows('placements', 'mous', 'mous');
  if (saved.length === 0) return MOUS;
  // `type` is free text in the CMS: anything unknown is filed under MoU
  // Partner so a typo cannot make the row vanish from both lists.
  return saved.map((r) => ({
    name: asText(r.name),
    domain: asText(r.domain),
    package: asText(r.package),
    type: asText(r.type) === 'Centre of Excellence' ? 'Centre of Excellence' : 'MoU Partner',
    docs: asText(r.docFile) ? [{ label: asText(r.docLabel), file: asText(r.docFile) }] : [],
  }));
}

/** Headline figures, shared by /placements/overview and /placements/statistics. */
export async function getHighlights() {
  const saved = await getRows('placements', 'statistics', 'highlights');
  if (saved.length === 0) return PLACEMENT_HIGHLIGHTS;
  return saved.map((r) => ({ value: asText(r.value), label: asText(r.label), sub: asText(r.sub) }));
}
