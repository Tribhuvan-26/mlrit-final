import type { Metadata } from 'next';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import DocActions from '@/components/examinations/DocActions';
import SideQuickNav from '@/components/SideQuickNav';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { REGULATIONS } from '@/lib/content/pages/examinations-data';

export const metadata: Metadata = { title: 'Regulations — Examinations — MLRIT' };

const STATUS_STYLES: Record<string, { pill: string; dot: string }> = {
  current:      { pill: 'bg-green-50 border-green-300 text-secondary',  dot: 'bg-secondary animate-pulse' },
  active:       { pill: 'bg-blue-50 border-blue-200 text-blue-700',     dot: 'bg-blue-500' },
  'phasing out':{ pill: 'bg-neutral-100 border-neutral-300 text-muted', dot: 'bg-muted' },
};

const BADGE_COLORS: Record<string, string> = {
  'M.Tech': 'bg-orange-50 border-orange-200 text-primary',
};
const DEFAULT_BADGE = 'bg-green-50 border-green-200 text-secondary';

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default async function RegulationsPage() {
  const row = await getSection('examinations', 'regulations').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/regulations', REGULATIONS);
  return (
    <>
      <ExaminationsHero
        title="Academic"
        italic="regulations."
        dek="All active and historical academic regulations governing B.Tech, M.Tech and MBA programmes at MLRIT — R25, R22, MLR20 and MLR18."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Regulations' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/regulations" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'regulations', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      <section id="regulations" className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">

          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('allRegulations', 'All Regulations')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">{copy('programme', 'Programme')}<span className="font-display italic font-medium" style={gradientText}>{copy('regulations', 'regulations.')}</span>
            </h2>
            <p className="mt-4 text-muted text-[1rem] max-w-[600px] leading-relaxed">{copy('asAnAutonomousInstitution', 'As an autonomous institution since 2015, MLRIT designs its own regulations approved by UGC and affiliated to JNTUH. Download the applicable regulation PDF for your programme and batch year.')}</p>
          </Reveal>

          {/* Regulation groups */}
          <div className="mt-8 space-y-10 md:mt-14 md:space-y-16">
            {d.regulationList.map((g, gi) => {
              const st = STATUS_STYLES[g.status.toLowerCase()] ?? STATUS_STYLES.active;
              return (
                <Reveal key={gi} preset="up" delay={gi * 0.06}>
                  {/* group header */}
                  <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
                    <span className="font-sans font-black text-foreground text-[1.5rem] tracking-tight">
                      {g.code}
                    </span>
                    <span className="font-mono text-muted text-[0.8rem]">— {g.title}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[0.62rem] font-mono font-bold tracking-wide uppercase ${st.pill}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                      {g.status}
                    </span>
                    <span className="ml-auto font-mono text-muted text-[0.7rem]">{g.years}</span>
                  </div>

                  {/* summary */}
                  <p className="text-muted text-[0.92rem] leading-relaxed mb-4 md:mb-6 max-w-[720px]">
                    {g.summary}
                  </p>

                  {/* doc cards */}
                  <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4" delay={0.06}>
                    {d.documentList.filter((f) => f.regulation === g.code).map((f, i) => (
                      <StaggerItem key={i}>
                        <div className="flex flex-col gap-3 rounded-2xl border-2 border-border bg-white p-4 md:p-6 h-full">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[0.62rem] font-mono font-bold tracking-widest uppercase w-fit ${BADGE_COLORS[f.badge] ?? DEFAULT_BADGE}`}>
                            {f.badge}
                          </span>
                          <h3 className="font-sans font-extrabold text-foreground text-[0.95rem] leading-snug">
                            {f.label}
                          </h3>
                          <p className="text-muted text-[0.82rem] leading-relaxed flex-1">{f.description}</p>
                          <DocActions href={f.pdf} viewLabel={d.viewLabel} downloadLabel={d.downloadLabel} />
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>

                  {gi < d.regulationList.length - 1 && (
                    <div className="mt-10 md:mt-16 border-t border-dashed border-border" />
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* Exam policy note */}
          <Reveal preset="up" delay={0.2}>
            <div className="mt-8 p-4 md:mt-16 md:p-5 rounded-xl border border-border bg-warm-light flex items-start gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="text-secondary shrink-0 mt-0.5" aria-hidden>
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 7v5M8 5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <p className="text-muted text-[0.88rem] leading-relaxed">
                {d.noteIntro}{' '}
                <a href={d.policyPdf} target="_blank" rel="noopener noreferrer"
                  className="text-secondary font-semibold hover:underline">{copy('examinationPolicyPdf', 'Examination Policy PDF')}</a>{d.noteMiddle}{' '}
                <a href={d.supportLink} className="text-secondary font-semibold hover:underline">{copy('examinationsSupport', 'Examinations Support')}</a>.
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
