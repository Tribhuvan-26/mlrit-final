import { applyContent } from './apply';
import type { AutoData } from './auto';
import { getSection } from './client';
import type { SectionKey } from './sections';

/**
 * A page's content: what was saved in the admin over the bundled `data`. The
 * CMS being unreachable must never take a public page down, so that falls back
 * to the bundled content too.
 */
export async function getPageData<T extends AutoData>(key: SectionKey, data: T): Promise<T> {
  const [page, section] = key.split('/');
  try {
    const row = await getSection(page, section);
    return row ? applyContent(data, row.content) : data;
  } catch (error) {
    console.error(`content ${key}: reading the CMS failed, using the bundled copy`, error);
    return data;
  }
}
