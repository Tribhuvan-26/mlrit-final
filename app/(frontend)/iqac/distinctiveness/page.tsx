import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { Section, H2 } from '@/components/PageSection';
import Reveal from '@/components/motion/Reveal';
import IQACQuickNav from '@/components/IQACQuickNav';
import { Bold } from '@/components/IQACBits';
import { getPageData } from '@/lib/content/page-data';
import { DISTINCTIVENESS } from '@/lib/content/pages/iqac-data';

export const metadata: Metadata = {
  title: 'Distinctiveness — IQAC — MLRIT',
  description: 'Service-driven learning through the National Service Scheme at MLR Institute of Technology.',
};

export default async function DistinctivenessPage() {
  const d = await getPageData('iqac/distinctiveness', DISTINCTIVENESS);
  return (
    <>
      <PageHeader
        eyebrow={d.headerEyebrow}
        title={d.headerTitle}
        italic={d.headerItalic}
        dek={d.headerDek}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'IQAC', href: '/iqac' }, { label: 'Distinctiveness' }]}
        variant="green"
      />
      <IQACQuickNav active="/iqac/distinctiveness" />

      <Section compact>
        <H2 italic="">{d.heading}</H2>
        <div className="mt-4 space-y-4 max-w-[860px]">
          {d.intro.map((para, i) => (
            <Reveal key={i} preset="right" delay={i * 0.05}>
              <p className="text-foreground leading-relaxed text-[1.02rem]"><Bold>{para}</Bold></p>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 md:mt-12 grid gap-4 md:gap-5 max-w-[960px]">
          {d.groups.map((g, i) => (
            <Reveal key={i} preset="up">
              <div className="rounded-2xl border border-border bg-white p-4 md:p-7">
                <h3 className="font-sans font-extrabold text-secondary text-[1.05rem] mb-3">{g.heading}</h3>
                {g.paragraph && <p className="text-muted leading-relaxed text-[0.95rem]">{g.paragraph}</p>}
                {g.bullets.length > 0 && (
                  <ul className="space-y-2.5">
                    {g.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                        <span className="text-muted leading-relaxed text-[0.95rem]"><Bold>{b}</Bold></span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
