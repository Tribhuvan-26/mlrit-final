import type { Metadata } from 'next';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { CITIZEN_CHARTER } from '@/lib/content/pages/examinations-data';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import DocActions from '@/components/examinations/DocActions';
import SideQuickNav from '@/components/SideQuickNav';

export const metadata: Metadata = {
  title: 'Citizen Charter — Examinations — MLRIT',
  description: 'The COE Citizen Charter outlines service timelines, standards and grievance redressal for examination-related services at MLRIT.',
};

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export const revalidate = 60;

export default async function CitizenCharterPage() {
  const row = await getSection('examinations', 'citizen-charter').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/citizen-charter', CITIZEN_CHARTER);

  return (
    <>
      <ExaminationsHero
        title="Citizen"
        italic="Charter."
        dek="The COE Citizen Charter defines service standards, processing timelines and grievance redressal for all examination-related services at MLRIT."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Citizen Charter' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/citizen-charter" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'citizen-charter', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      <section id="citizen-charter" className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">

          {/* Intro + Download */}
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('serviceStandards', 'Service Standards')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.04]">
              {d.headingLead}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('expectFromUs', 'expect from us.')}</span>
            </h2>
            <p className="mt-4 text-muted text-[0.93rem] max-w-[660px] leading-relaxed">{copy('theCitizenCharterCommits', 'The Citizen Charter commits the Controller of Examinations office to delivering services within defined timelines. It also outlines the grievance redressal procedure for unresolved complaints.')}</p>
            <div className="mt-4 md:mt-6">
              <DocActions href={d.charterPdf} viewLabel={copy('viewLabel', 'View PDF')} downloadLabel={copy('downloadLabel', 'Download PDF')} />
            </div>
          </Reveal>

          {/* Service table */}
          <div className="mt-8 md:mt-14 overflow-x-auto">
            <Reveal>
              <span className="font-mono text-[0.68rem] font-bold tracking-[0.2em] uppercase text-muted">{copy('serviceTimelines', 'Service Timelines')}</span>
            </Reveal>
            <Stagger className="mt-3 md:mt-5 space-y-3" delay={0.05}>
              {d.serviceList.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 rounded-xl border border-border bg-warm-light px-4 py-3 md:px-5 md:py-4">
                    <div className="sm:w-[42%]">
                      <p className="font-sans font-extrabold text-foreground text-[0.92rem]">{s.service}</p>
                      <p className="mt-0.5 text-muted text-[0.82rem] leading-snug">{s.description}</p>
                    </div>
                    <div className="sm:flex-1 sm:text-right">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-border font-mono text-[0.72rem] font-bold text-secondary">
                        {s.timeline}
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Grievance */}
          <Reveal preset="up" delay={0.2}>
            <div className="mt-8 md:mt-14 rounded-2xl border border-border bg-warm-light p-5 md:p-8">
              <h3 className="font-sans font-extrabold text-foreground text-[1.05rem] mb-3">{copy('grievanceRedressal', 'Grievance Redressal')}</h3>
              <p className="text-muted text-[0.88rem] leading-relaxed mb-3 md:mb-4">
                {d.escalateIntro}{' '}
                <a href={d.emailLink} className="text-secondary font-semibold hover:underline">{copy('coeMlrinstitutionsAcIn', 'coe@mlrinstitutions.ac.in')}</a>{' '}
                {d.escalateOutro}
              </p>
              <a
                href={d.contactLink}
                className="inline-flex items-center gap-2 text-secondary font-semibold text-[0.88rem] hover:underline"
              >{copy('contactCoeOffice', 'Contact COE Office →')}</a>
            </div>
          </Reveal>

        </div>
      </section>

        </div>
      </div>
    </>
  );
}
