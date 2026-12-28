import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { Section, H2, Lede } from '@/components/PageSection';
import { getPageData } from '@/lib/content/page-data';
import { DISCLOSURES } from '@/lib/content/pages/iqac-data';

export const metadata: Metadata = {
  title: 'Mandatory Disclosures — MLRIT',
  description:
    'AICTE mandatory disclosure documents for MLR Institute of Technology, year-wise from 2017-18 to 2025-26.',
};

export default async function MandatoryDisclosuresPage() {
  const d = await getPageData('about/disclosures', DISCLOSURES);
  return (
    <>
      <PageHeader
        eyebrow={d.headerEyebrow}
        title={d.headerTitle}
        italic={d.headerItalic}
        dek={d.headerDek}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Mandatory Disclosures' }]}
      />

      <Section id="documents">
        <H2 italic="">{d.heading}</H2>
        <Lede>{d.intro}</Lede>
        <div className="mt-5 md:mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {d.documents.map((doc, i) => (
            <a
              key={i}
              href={doc.href}
              target={doc.href.startsWith('http') ? '_blank' : undefined}
              rel={doc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group block rounded-2xl border border-border bg-white p-4 md:p-6 hover:border-secondary hover:-translate-y-1 transition-all"
            >
              <div className="font-mono text-[0.62rem] font-bold tracking-[0.2em] uppercase text-secondary mb-2">{doc.tag}</div>
              <div className="font-sans font-extrabold text-foreground text-[0.95rem] group-hover:text-secondary transition-colors leading-snug">{doc.label}</div>
              <div className="mt-3 inline-flex items-center gap-1 text-secondary font-semibold text-[0.78rem] group-hover:gap-2 transition-all">{d.openLabel}</div>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
