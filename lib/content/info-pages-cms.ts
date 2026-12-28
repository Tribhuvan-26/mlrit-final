import { getInfoPage, type InfoPage } from '@/lib/info-pages';
import { blocksToData, dataToBlocks } from '@/lib/content/info-blocks';
import { getPageData } from '@/lib/content/page-data';
import type { INFO_SECTIONS } from '@/lib/content/pages/info';

/** Section holding each page's body: `about/messages/dean` -> `about/messages-dean`. */
const sectionKey = (slug: string) => slug.replace(/^([^/]+\/[^/]+)\//, '$1-') as keyof typeof INFO_SECTIONS;

/**
 * An info page with its CMS overrides applied: header from the shared
 * info/pages list, body from the page's own section (lib/content/pages/info.ts).
 *
 * The bundled INFO_PAGES entry is the fallback, exactly like every section
 * component on the homepage: an empty or missing CMS value leaves the shipped
 * copy in place, so an unsaved page renders as before.
 */
export async function getInfoPageContent(slug: string): Promise<InfoPage | null> {
  const bundled = getInfoPage(slug);
  if (!bundled) return null;
  const base = {
    ...bundled,
    blocks: dataToBlocks(bundled.blocks, await getPageData(sectionKey(slug), blocksToData(bundled.blocks))),
  };

  try {
    const [{ getSection }, { asRepeaterItems, asText }] = await Promise.all([
      import('@/lib/content/client'),
      import('@/lib/content/sections'),
    ]);

    const row = await getSection('info', 'pages');
    const rows = asRepeaterItems((row?.content as Record<string, unknown> | undefined)?.pages);
    const match = rows.find((r) => asText(r.slug) === slug);
    if (!match) return base;

    return {
      ...base,
      eyebrow: asText(match.eyebrow, base.eyebrow),
      title: asText(match.title, base.title),
      italic: asText(match.italic, base.italic ?? '') || undefined,
      dek: asText(match.dek, base.dek),
    };
  } catch {
    // A CMS lookup must never take a public page down.
    return base;
  }
}
