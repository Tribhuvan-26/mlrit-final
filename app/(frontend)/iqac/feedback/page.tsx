import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { Section, H2 } from '@/components/PageSection';
import IQACQuickNav from '@/components/IQACQuickNav';
import { LinkList } from '@/components/IQACBits';
import { getPageData } from '@/lib/content/page-data';
import { FEEDBACK } from '@/lib/content/pages/iqac-data';

export const metadata: Metadata = { title: 'Feedback & SSS — IQAC — MLRIT' };

export default async function FeedbackPage() {
  const d = await getPageData('iqac/feedback', FEEDBACK);
  return (
    <>
      <PageHeader
        eyebrow="IQAC"
        title="Feedback & SSS"
        italic=""
        dek="Stakeholder feedback forms and the Student Satisfaction Survey."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'IQAC', href: '/iqac' }, { label: 'Feedback & SSS' }]}
        variant="green"
      />
      <IQACQuickNav active="/iqac/feedback" />

      <Section compact>
        <H2 italic="">{d.heading}</H2>
        <LinkList items={d.links} comingSoon={d.comingSoon} />
      </Section>
    </>
  );
}
