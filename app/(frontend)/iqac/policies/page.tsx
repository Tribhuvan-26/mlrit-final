import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { Section, H2, Lede } from '@/components/PageSection';
import IQACQuickNav from '@/components/IQACQuickNav';
import { getPageData } from '@/lib/content/page-data';
import { POLICIES } from '@/lib/content/pages/iqac-data';

export const metadata: Metadata = {
  title: 'Policies — IQAC — MLRIT',
  description:
    'Institutional policy documents at MLR Institute of Technology — admission, examination, research, IP, consultancy, welfare and quality systems.',
};

export default async function IqacPoliciesPage() {
  const d = await getPageData('iqac/policies', POLICIES);
  return (
    <>
      <PageHeader
        eyebrow={d.headerEyebrow}
        title={d.headerTitle}
        italic={d.headerItalic}
        dek={d.headerDek}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'IQAC', href: '/iqac' }, { label: 'Policies' }]}
        variant="green"
      />
      <IQACQuickNav active="/iqac/policies" />

      <Section compact id="documents">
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
