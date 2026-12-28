import type { DownloadsProps } from '@/components/ResearchOverviewSections';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { DOWNLOAD_LABELS } from '@/lib/content/pages/research-data';
import { asText } from '@/lib/content/values';

/** The document list, shown on /research/downloads and on /research. */
export async function getDownloads(): Promise<DownloadsProps> {
  const row = await getSection('research', 'downloads').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const text = (key: string) => asText(c[key]) || undefined;
  return {
    eyebrow: text('eyebrow'),
    titleLead: text('titleLead'),
    titleAccent: text('titleAccent'),
    intro: text('intro'),
    email: text('email'),
    note: text('note'),
    documents: c.documents,
    ...(await getPageData('research/downloads', DOWNLOAD_LABELS)),
  };
}
