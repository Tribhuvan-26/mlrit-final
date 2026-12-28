import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { Section, H2 } from '@/components/PageSection';
import IQACQuickNav from '@/components/IQACQuickNav';
import { LinkList } from '@/components/IQACBits';
import { getPageData } from '@/lib/content/page-data';
import { REPORTS } from '@/lib/content/pages/iqac-data';

export const metadata: Metadata = { title: 'Reports — IQAC — MLRIT' };

export default async function ReportsPage() {
  const d = await getPageData('iqac/reports', REPORTS);
  return (
    <>
      <PageHeader
        eyebrow="IQAC"
        title="Reports"
        italic=""
        dek="Annual, audit and accreditation reports published by the IQAC."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'IQAC', href: '/iqac' }, { label: 'Reports' }]}
        variant="green"
      />
      <IQACQuickNav active="/iqac/reports" />

      <Section compact>
        <H2 italic="">{d.heading}</H2>
        <LinkList items={d.links} comingSoon={d.comingSoon} />
      </Section>
    </>
  );
}
