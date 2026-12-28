import type { Metadata } from 'next';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { ANNUAL_REPORTS } from '@/lib/content/pages/examinations-data';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';

export const metadata: Metadata = {
  title: 'Annual Reports — Examinations — MLRIT',
  description: 'Annual examination reports from the Controller of Examinations office at MLRIT.',
};

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export const revalidate = 60;

export default async function AnnualReportsPage() {
  const row = await getSection('examinations', 'annual-reports').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/annual-reports', ANNUAL_REPORTS);

  return (
    <>
      <ExaminationsHero
        title="Annual"
        italic="Reports."
        dek="Year-wise examination activity reports published by the Controller of Examinations office — performance data, process reviews and regulatory compliance."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Annual Reports' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/annual-reports" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'annual-reports', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      <section id="annual-reports" className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">

          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('reports', 'Reports')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.04]">
              {d.headingLead}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('examinationReports', 'examination reports.')}</span>
            </h2>
          </Reveal>

          <Stagger className="mt-6 md:mt-10 grid md:grid-cols-3 gap-3 md:gap-5" delay={0.07}>
            {d.reportList.map((r, i) => (
              <StaggerItem key={i}>
                <div className="rounded-2xl border border-border bg-warm-light p-4 md:p-6 h-full flex flex-col gap-3 md:gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full border text-[0.62rem] font-mono font-bold tracking-widest uppercase bg-green-50 border-green-200 text-secondary">
                      {r.year}
                    </span>
                    {r.isLatest && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[0.58rem] font-bold tracking-wide uppercase">
                        <span className="w-1 h-1 rounded-full bg-secondary animate-pulse" />{copy('latest', 'Latest')}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-sans font-extrabold text-foreground text-[0.95rem] leading-snug mb-2">{r.title}</h3>
                    <p className="text-muted text-[0.82rem] leading-relaxed">{r.description}</p>
                  </div>
                  <a
                    href={r.link}
                    target={r.isExternal ? '_blank' : undefined}
                    rel={r.isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 text-secondary font-bold text-[0.8rem] hover:underline mt-auto"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M7 2v7M4 7l3 3 3-3M2 12h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {r.isExternal ? d.requestExternal : d.requestLabel}
                  </a>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal preset="up" delay={0.2}>
            <div className="mt-6 md:mt-10 p-4 md:p-5 rounded-xl border border-border bg-warm-light flex items-start gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="text-secondary shrink-0 mt-0.5" aria-hidden>
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 7v5M8 5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <p className="text-muted text-[0.85rem] leading-relaxed">
                {d.noteIntro}{' '}
                <a href={d.emailLink} className="text-secondary font-semibold hover:underline">{copy('coeMlrinstitutionsAcIn', 'coe@mlrinstitutions.ac.in')}</a>{' '}
                {d.noteMiddle}{' '}
                <a href={d.contactLink} className="text-secondary font-semibold hover:underline">{copy('contactUs', 'Contact Us')}</a>{' '}
                {d.noteEnd}
              </p>
            </div>
          </Reveal>

        </div>
      </section>

        </div>
      </div>
    </>
  );
}
