import type { Metadata } from 'next';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { PYQS } from '@/lib/content/pages/examinations-data-pyqs';

export const metadata: Metadata = { title: 'Previous Question Papers — Examinations — MLRIT' };

type Paper = (typeof PYQS.btechPapers)[number];

const byYear = (papers: Paper[]) =>
  [...new Set(papers.map((p) => p.year))].map((year) => ({ year, entries: papers.filter((p) => p.year === year) }));

/* ── Sub-components ──────────────────────────────────────────────── */
const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
};

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M7 2v7M4 7l3 3 3-3M2 12h10"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function YearSection({ group, d, badge, badgeClass }: {
  group: { year: string; entries: Paper[] };
  d: typeof PYQS;
  badge: string;
  badgeClass: string;
}) {
  return (
    <div>
      {/* year heading */}
      <div className="flex items-center gap-3 mb-4">
        <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[0.65rem] font-mono font-bold tracking-widest uppercase ${badgeClass}`}>
          {badge}
        </span>
        <span className="font-sans font-black text-foreground text-[1.1rem] tracking-tight">
          {group.year}
        </span>
        <div className="flex-1 h-px bg-border" />
        <span className="font-mono text-muted text-[0.65rem]">{group.entries.length} {group.entries.length !== 1 ? d.setPlural : d.setSingular}</span>
      </div>

      {/* entry cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6 md:mb-10">
        {group.entries.map((e, i) => (
          <a
            key={i}
            href={e.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3.5
              hover:border-secondary hover:-translate-y-0.5 hover:shadow-sm transition-all"
          >
            {/* RAR icon */}
            <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-secondary/8 text-secondary">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
                <rect x="3" y="2" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/>
                <path d="M7 6h6M7 9.5h4M7 13h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                <path d="M13 11l2 2-2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-sans font-semibold text-foreground text-[0.83rem] leading-snug group-hover:text-secondary transition-colors truncate">
                {e.label}
              </p>
              <p className="font-mono text-muted text-[0.6rem] mt-0.5 uppercase tracking-wide">{d.fileNote}</p>
            </div>
            <div className="shrink-0 text-muted group-hover:text-secondary transition-colors">
              <DownloadIcon />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────── */
export default async function PYQsPage() {
  const row = await getSection('examinations', 'pyqs').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/pyqs', PYQS);
  return (
    <>
      <ExaminationsHero
        title="Previous Question"
        italic="Papers."
        dek="Download past examination question papers for B.Tech and PG (M.Tech / MBA) programmes. All files are RAR archives — extract with WinRAR or 7-Zip."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Previous Papers' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/pyqs" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'pyqs', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      <section id="pyqs" className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">

          {/* ── B.Tech section ── */}
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('undergraduate', 'Undergraduate')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.04]">
              {d.btechHeading}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('questionPapers', 'Question Papers.')}</span>
            </h2>
            <p className="mt-3 text-muted text-[0.9rem] max-w-[540px] leading-relaxed">{copy('semesterWiseArchivesFrom', 'Semester-wise archives from 2016 to 2026, organised by year.')}</p>
          </Reveal>

          <Stagger className="mt-6 md:mt-10" delay={0.05}>
            {byYear(d.btechPapers).map((group) => (
              <StaggerItem key={group.year}>
                <YearSection group={group} d={d} badge={copy('bTech', 'B.Tech')} badgeClass={copy('bgGreen50Border', 'bg-green-50 border-green-200 text-secondary')} />
              </StaggerItem>
            ))}
          </Stagger>

          {/* divider */}
          <div className="my-8 md:my-14 border-t-2 border-dashed border-border" />

          {/* ── PG section ── */}
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-primary">{copy('postgraduate', 'Postgraduate')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.04]">
              {d.pgHeading}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('questionPapers', 'Question Papers.')}</span>
            </h2>
            <p className="mt-3 text-muted text-[0.9rem] max-w-[540px] leading-relaxed">{copy('pgProgrammeArchivesFrom', 'PG programme archives from 2020 to 2026.')}</p>
          </Reveal>

          <Stagger className="mt-6 md:mt-10" delay={0.05}>
            {byYear(d.pgPapers).map((group) => (
              <StaggerItem key={group.year}>
                <YearSection group={group} d={d} badge={copy('mTechMba', 'M.Tech / MBA')} badgeClass={copy('bgOrange50Border', 'bg-orange-50 border-orange-200 text-primary')} />
              </StaggerItem>
            ))}
          </Stagger>

          {/* info note */}
          <Reveal preset="up" delay={0.2}>
            <div className="mt-6 p-4 md:mt-10 md:p-5 rounded-xl border border-border bg-warm-light flex items-start gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="text-secondary shrink-0 mt-0.5" aria-hidden>
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 7v5M8 5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <p className="text-muted text-[0.88rem] leading-relaxed">
                {d.noteIntro}{' '}
                <a href={d.portalLink} target="_blank" rel="noopener noreferrer"
                  className="text-secondary font-semibold hover:underline">{copy('mlritExamPortal', 'MLRIT Exam Portal')}</a>
                {d.noteExtractor}{' '}
                <a href={d.winrarLink} target="_blank" rel="noopener noreferrer"
                  className="text-secondary font-semibold hover:underline">{copy('winrar', 'WinRAR')}</a>{' '}
                {d.noteOr}{' '}
                <a href={d.sevenZipLink} target="_blank" rel="noopener noreferrer"
                  className="text-secondary font-semibold hover:underline">{copy('text7Zip', '7-Zip')}</a>{' '}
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
