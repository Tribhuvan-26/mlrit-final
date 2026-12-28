import type { Metadata } from 'next';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import DocActions from '@/components/examinations/DocActions';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { TIMETABLE_EXTERNAL } from '@/lib/content/pages/examinations-data-timetables';

export const metadata: Metadata = { title: 'External (SEE) Timetable — Examinations — MLRIT' };

const BADGE_COLORS: Record<string, string> = {
  MBA: 'bg-orange-50 border-orange-200 text-primary',
  'M.Tech': 'bg-blue-50 border-blue-200 text-blue-700',
  'Ph.D.': 'bg-purple-50 border-purple-200 text-purple-700',
};
const DEFAULT_BADGE = 'bg-green-50 border-green-200 text-secondary';

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default async function ExternalTimetablePage() {
  const row = await getSection('examinations', 'timetable-external').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/timetable-external', TIMETABLE_EXTERNAL);
  return (
    <>
      <ExaminationsHero
        title="External (SEE)"
        italic="Timetables."
        dek="Semester End Examination (SEE) timetables for Regular, Supplementary and Advance Supplementary examinations across all programmes and regulations."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Timetables', href: '/examinations/timetable/external' },
          { label: 'External' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/timetable/external" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'timetable-external', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      {/* Internal / External pill toggle */}
      <div className="bg-white border-b border-border">
        <div className="w-full px-4 md:px-10 lg:px-12 py-3">
          <div className="inline-flex items-center rounded-full bg-warm-light border border-border p-1 gap-1">
            <a
              href={d.internalLink}
              className="px-4 py-2 md:px-5 rounded-full font-sans font-bold text-[0.82rem] text-muted hover:text-foreground transition-all duration-200"
            >
              {d.tabInternal}
            </a>
            <a
              href={d.externalLink}
              aria-current="page"
              className="px-4 py-2 md:px-5 rounded-full font-sans font-bold text-[0.82rem] bg-primary text-white shadow-card-soft transition-all duration-200"
            >
              {d.tabExternal}
            </a>
          </div>
        </div>
      </div>

      <section id="timetable-external" className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">
              {d.countLead} · {d.timetables.length} {d.countUnit}
            </span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">
              {d.headingLead}{' '}<span className="font-display italic font-medium" style={gradientText}>{copy('schedules', 'schedules.')}</span>
            </h2>
            <p className="mt-3 text-muted text-[0.93rem] max-w-[620px] leading-relaxed">{copy('allTimetablesAreHosted', 'All timetables are hosted locally. Use View to open in-browser or Download to save a copy.')}</p>
          </Reveal>

          <Stagger className="mt-6 md:mt-10 grid md:grid-cols-2 gap-3 md:gap-5" delay={0.05}>
            {d.timetables.map((t, i) => (
              <StaggerItem key={i}>
                <div className="group flex flex-col gap-3 md:gap-4 rounded-2xl border-2 border-border bg-white p-5 md:p-7 hover:border-secondary hover:-translate-y-0.5 transition-all h-full">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[0.65rem] font-mono font-bold tracking-widest uppercase ${BADGE_COLORS[t.programme] ?? DEFAULT_BADGE}`}>
                      {t.programme}
                    </span>
                    {t.isCurrent && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[0.6rem] font-bold tracking-wide uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />{copy('current', 'Current')}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-sans font-extrabold text-foreground text-[1.05rem] leading-snug group-hover:text-secondary transition-colors">
                      {t.title}
                    </h3>
                    <p className="mt-2 font-mono text-muted text-[0.72rem] tracking-wide uppercase">{t.regulation} · {t.period}</p>
                  </div>
                  <DocActions
                    href={t.pdf}
                    viewLabel={copy('viewPdf', 'View PDF')}
                    downloadLabel={copy('download', 'Download')}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal preset="up" delay={0.3}>
            <div className="mt-6 p-4 md:mt-8 md:p-5 rounded-xl border border-border bg-warm-light flex items-start gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-secondary shrink-0 mt-0.5" aria-hidden>
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 7v5M8 5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <p className="text-muted text-[0.88rem] leading-relaxed">
                {d.noteIntro}{' '}
                <a href={d.circularsLink} className="text-secondary font-semibold hover:underline">{copy('circulars', 'Circulars')}</a>{' '}
                {d.noteMiddle}{' '}
                <a href={d.coeLink} className="text-secondary font-semibold hover:underline">{copy('coeOffice', 'COE office')}</a>.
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
