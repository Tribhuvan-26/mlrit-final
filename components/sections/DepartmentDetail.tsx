'use client';

/**
 * Department detail page — legacy-style layout, premium polish.
 *
 *   ┌──────────────────────────────────────────────────────┐
 *   │ Hero (green) — eyebrow pill + dept title            │
 *   ├──────────────────────────────────────────────────────┤
 *   │ Sticky dark tab bar — Overview · Objectives · …     │
 *   ├──────┬───────────────────────────────────────────────┤
 *   │ Side │ Active panel content                          │
 *   │ nav  │   • Introduction + HOD card                   │
 *   │      │   • Vision & Mission                          │
 *   │      │   • Innovative Teaching                       │
 *   │      │   • History · Labs accordions                 │
 *   └──────┴───────────────────────────────────────────────┘
 */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Department } from '@/lib/departments';
import type { DeptData } from '@/lib/dept-data';
import type { DeptCurriculum, DeptLabels } from '@/lib/content/pages/departments-data';
import type { SyllabusDocuments } from '@/lib/content/pages/departments-data-syllabus';
import type { FacultyProfile } from '@/lib/faculty';
import { hasProfile } from '@/lib/faculty-shared';
import DepartmentHero from '@/components/sections/DepartmentHero';
import DeptIntakeChart from '@/components/DeptIntakeChart';
import { fillText } from '@/lib/fill-text';
import type { ProgramSyllabus } from '@/lib/syllabus-store';
import { useHideOnScroll } from '@/lib/useHideOnScroll';

type CurriculumProps = {
  curriculum: DeptCurriculum;
  documents: SyllabusDocuments;
  /** Programme -> regulation -> semester -> subjects, only for what this page shows. */
  syllabus: Record<string, ProgramSyllabus>;
};
type Props = CurriculumProps & { department: Department; data: DeptData; faculty: FacultyProfile[]; labels: DeptLabels };
type PanelProps = { d: Department; data: DeptData; t: DeptLabels };
type PublicPanelProps = Omit<PanelProps, 'd'>;
type FacultyPanelProps = PanelProps & { faculty: FacultyProfile[] };

type TabId =
  | 'overview'
  | 'objectives'
  | 'faculty'
  | 'academics'
  | 'achievements'
  | 'publications'
  | 'placements'
  | 'mous'
  | 'committees';

const tabsFrom = (t: DeptLabels): { id: TabId; label: string }[] => [
  { id: 'overview',     label: t.tabOverview },
  { id: 'objectives',   label: t.tabObjectives },
  { id: 'faculty',      label: t.tabFaculty },
  { id: 'academics',    label: t.tabCurriculum },
  { id: 'achievements', label: t.tabAchievements },
  { id: 'publications', label: t.tabPublications },
  { id: 'placements',   label: t.tabPlacements },
  { id: 'mous',         label: t.tabMous },
  { id: 'committees',   label: t.tabCommittees },
];

const quickNavFrom = (t: DeptLabels): Record<TabId, { id: string; label: string }[]> => ({
  overview: [
    { id: 'intro',     label: t.navIntroduction },
    { id: 'vm',        label: t.navVision },
    { id: 'teaching',  label: t.navTeaching },
    { id: 'history',   label: t.navHistory },
    { id: 'labs',      label: t.navLabs },
  ],
  objectives: [
    { id: 'peos',     label: t.navPeos },
    { id: 'obe',      label: t.navObe },
    { id: 'handbook', label: t.navHandbook },
  ],
  faculty: [
    { id: 'all-faculty', label: t.navFaculty },
  ],
  academics: [
    { id: 'syllabus-pdfs', label: t.navSyllabusPdfs },
    { id: 'catalog',       label: t.navCatalog },
    { id: 'explorer',      label: t.navExplorer },
  ],
  achievements: [
    { id: 'achieve', label: t.navAchievements },
    { id: 'honour',  label: t.navHonour },
  ],
  publications: [
    { id: 'pubs', label: t.navPublications },
  ],
  placements: [
    { id: 'placement-stats', label: t.navPlacements },
    { id: 'intern-stats',    label: t.navInternships },
  ],
  mous: [
    { id: 'mous', label: t.navMous },
  ],
  committees: [
    { id: 'dac',     label: t.navDac },
    { id: 'pac',     label: t.navPac },
    { id: 'experts', label: t.navExperts },
  ],
});

export default function DepartmentDetail({ department: d, data, faculty, labels: t, curriculum, documents, syllabus }: Props) {
  const [tab, setTab] = useState<TabId>('overview');
  const [activeNav, setActiveNav] = useState<string>('intro');
  const navHidden = useHideOnScroll();

  // Some departments (e.g. the shared first-year foundation) have no
  // placements/internships or industry MoUs — hide those tabs rather than
  // showing an empty section.
  const showPlacements = !!(
    data.placementStats?.length ||
    data.internStats?.length ||
    data.internships?.length ||
    data.internList?.length
  );
  const showMous = !!(data.mous?.length || data.mouNote);
  const visibleTabs = tabsFrom(t).filter(({ id }) => {
    if (id === 'placements') return showPlacements;
    if (id === 'mous') return showMous;
    if (id === 'academics') return d.level !== 'pg' || d.slug === 'mba';
    return true;
  });

  // The H&S Curriculum tab shows each branch's Year 1 syllabus instead of the
  // usual PDFs/catalog/explorer layout — give it its own quick-nav. MBA shows a
  // single complete-syllabus document.
  const quickNavItems: { id: string; label: string }[] =
    tab === 'academics' && d.slug === 'hs'
      ? [
          { id: 'syllabus-pdfs',   label: t.navFirstYearPdf },
          { id: 'syllabus-inline', label: t.navFirstYear },
        ]
      : tab === 'academics' && d.slug === 'mba'
        ? [{ id: 'syllabus-pdfs', label: t.navMbaSyllabus }]
        : quickNavFrom(t)[tab];

  // Scroll-spy — highlight nav item matching the section in view.
  // quickNavItems is derived synchronously from tab — listing tab alone is correct.
  useEffect(() => {
    const items = quickNavItems;
    if (!items.length) return;
    setActiveNav(items[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveNav(visible[0].target.id);
      },
      { rootMargin: '-220px 0px -60% 0px', threshold: 0 }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 220;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      {/* ── HERO — editorial chapter cover ─────────────────── */}
      <DepartmentHero department={d} reels={d.reels ?? []} labels={t} />

      {/* ── STICKY TAB BAR ─────────────────────────────────── */}
      <nav
        className={`bg-white border-b border-border sticky z-40 transition-[top,transform] duration-300 ease-out-quart lg:translate-y-0 ${
          navHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ top: 'var(--subnav-top)' }}
      >
        {/* Mobile / tablet — all tabs visible at once, wrapping instead of scrolling off-screen.
            The whole bar slides away on scroll-down and back on scroll-up, same as the main
            navbar — but only below lg (the lg:translate-y-0 override keeps desktop static). */}
        <div className="flex flex-wrap gap-1 max-w-[1600px] mx-auto pl-4 pr-14 py-1.5 lg:hidden">
          {visibleTabs.map(({ id, label }) => {
            const active = id === tab;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  window.scrollTo({
                    top: Math.max(0, window.scrollY),
                    behavior: 'auto',
                  });
                }}
                className={`px-2.5 py-1 rounded-full text-[0.7rem] leading-tight font-medium border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-primary text-white border-primary font-semibold'
                    : 'bg-white text-muted border-border hover:border-primary hover:text-foreground'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Desktop — original horizontal underline tabs, unchanged */}
        <div className="hidden lg:flex items-center gap-1 max-w-[1600px] mx-auto px-2 md:px-6 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {visibleTabs.map(({ id, label }) => {
            const active = id === tab;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  window.scrollTo({
                    top: Math.max(0, window.scrollY),
                    behavior: 'auto',
                  });
                }}
                className={`shrink-0 px-4 py-4 font-sans font-medium text-[0.88rem] border-b-2 transition-all whitespace-nowrap ${
                  active
                    ? 'text-foreground border-primary font-semibold'
                    : 'text-muted hover:text-foreground border-transparent hover:border-primary'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── BODY — sidebar + panels ────────────────────────── */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-14">
          {/* Sidebar */}
          <aside className="lg:sticky lg:self-start lg:top-[calc(var(--subnav-top)+80px)] transition-[top] duration-300 ease-out-quart">
            <div className="font-mono text-[0.62rem] font-extrabold tracking-[0.22em] uppercase text-secondary mb-4">
              {t.navHeading}
            </div>
            <nav className="flex flex-col gap-0.5">
              {quickNavItems.map((n) => {
                const active = activeNav === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleNavClick(n.id)}
                    className={`group flex items-center gap-3 py-2.5 pl-3 pr-2 rounded-r-md text-left text-[0.86rem] transition-all duration-200 border-l-2 ${
                      active
                        ? 'border-primary bg-primary/[0.08] text-primary font-bold'
                        : 'border-transparent text-muted hover:text-foreground hover:border-border'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        active ? 'bg-primary' : 'bg-subtle group-hover:bg-foreground'
                      }`}
                    />
                    {n.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Panels */}
          <div className="min-w-0">
            {tab === 'overview'     && <OverviewPanel t={t} d={d} data={data} faculty={faculty} />}
            {tab === 'objectives'   && <ObjectivesPanel t={t} d={d} data={data} />}
            {tab === 'faculty'      && <FacultyPanel t={t} d={d} data={data} faculty={faculty} />}
            {tab === 'academics'    && <AcademicsPanel d={d} curriculum={curriculum} documents={documents} syllabus={syllabus} />}
            {tab === 'achievements' && <AchievementsPanel t={t} data={data} />}
            {tab === 'publications' && <PublicationsPanel t={t} data={data} />}
            {tab === 'placements'   && <PlacementsPanel t={t} data={data} />}
            {tab === 'mous'         && <MousPanel t={t} data={data} />}
            {tab === 'committees'   && <CommitteesPanel t={t} data={data} />}
          </div>
        </div>
      </div>
    </>
  );
}

/* ═════════════════════════════════════════════════════════
   Reusable bits
   ═════════════════════════════════════════════════════════ */

function PanelHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-sans font-black tracking-tighter-2 text-foreground text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.15] scroll-mt-[220px]"
    >
      {children}
      <span aria-hidden className="block mt-4 w-[60px] h-[4px] rounded-sm bg-primary" />
    </h2>
  );
}

function SubHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div
      id={id}
      className="mt-12 mb-5 pb-2 border-b-2 border-secondary/15 font-sans font-extrabold text-[0.72rem] tracking-[0.14em] uppercase text-secondary scroll-mt-[220px]"
    >
      {children}
    </div>
  );
}

function Accordion({
  id,
  title,
  defaultOpen,
  autoToggle,
  children,
}: {
  id?: string;
  title: string;
  defaultOpen?: boolean;
  autoToggle?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoToggle || !id) return;
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOpen(entry.isIntersecting),
      { rootMargin: '-220px 0px -40% 0px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [autoToggle, id]);

  return (
    <div
      ref={rootRef}
      id={id}
      className="mb-4 rounded-xl bg-white shadow-card-soft overflow-hidden scroll-mt-[220px]"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left border-l-[3px] transition-all duration-200 ${
          open
            ? 'border-primary bg-primary/[0.04]'
            : 'border-secondary hover:border-primary hover:bg-secondary/[0.04] hover:translate-x-1'
        }`}
      >
        <span className="font-sans font-bold text-foreground text-[0.95rem]">{title}</span>
        <span className={`text-xs transition-transform duration-300 ${open ? 'rotate-180 text-primary' : 'text-subtle'}`}>
          ▼
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out-smooth"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function AccentCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-white p-7 shadow-card-soft border-t-[3px] border-t-secondary hover:-translate-y-1 hover:shadow-card-strong hover:border-t-primary transition-all duration-300">
      <h3 className="font-sans font-extrabold text-foreground text-xl tracking-tighter-2 mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 1 — OVERVIEW
   ═════════════════════════════════════════════════════════ */

function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?|Prof\.?)\s*/i, '')
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function OverviewPanel({ d, data, t, faculty: allFaculty }: FacultyPanelProps) {
  const hods = allFaculty.filter((f) => f.isHod);
  const primaryHod = hods[0];
  const hodPhoto = primaryHod?.image ?? data.faculty.find((f) => /head|hod/i.test(f.role))?.photo;
  const initials = getInitials(d.hod.name);
  const message = data.hodMessage;

  return (
    <div className="space-y-2">
      <PanelHeading id="intro">{t.introHeading}</PanelHeading>

      {/* ── HOD Message — editorial section ─────────────────────────────────── */}
      <div className="mt-8 space-y-4">
        {hods.length > 0 ? hods.map((hodFaculty, idx) => (
          <div
            key={hodFaculty.id}
            className="rounded-2xl overflow-hidden"
            style={{ background: '#fff', border: '1px solid #e8e3d8', borderLeft: '4px solid var(--primary)' }}
          >
            <div className="flex flex-col sm:flex-row gap-0">
              {/* Portrait */}
              <div
                className="relative flex-shrink-0 overflow-hidden"
                style={{ width: 'clamp(140px, 22%, 200px)', minHeight: 'clamp(180px, 25vw, 260px)' }}
              >
                {hodFaculty.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={hodFaculty.image}
                    alt={hodFaculty.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: '50% 12%' }}
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'linear-gradient(160deg, #1F6B24 0%, #2d8b55 100%)' }}
                  >
                    <span className="font-sans font-black text-white text-[2.2rem] tracking-wider opacity-90">
                      {getInitials(hodFaculty.name)}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Message */}
              <div className="flex flex-col justify-center gap-4 p-7 md:p-9 flex-1 min-w-0">
                <div
                  className="font-mono text-[0.62rem] font-extrabold tracking-[0.2em] uppercase"
                  style={{ color: 'var(--primary)' }}
                >
                  {t.hodCaption}
                </div>

                <blockquote
                  className="font-display italic leading-[1.85] text-foreground/82"
                  style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.1rem)' }}
                >
                  &ldquo;{hodFaculty.hodMessage || (idx === 0 ? message : (data.hod2Message || hodFaculty.description || message))}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 pt-1">
                  <div className="h-px w-8 rounded-full" style={{ background: 'var(--primary)', opacity: 0.5 }} />
                  <div>
                    <p className="font-sans font-bold text-foreground text-[0.9rem] leading-snug">
                      {hodFaculty.name}
                    </p>
                    <p className="font-mono text-[0.67rem] text-muted tracking-wide">
                      {hodFaculty.designation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: '#fff', border: '1px solid #e8e3d8', borderLeft: '4px solid var(--primary)' }}
          >
            <div className="flex flex-col sm:flex-row gap-0">
              <div
                className="relative flex-shrink-0 overflow-hidden"
                style={{ width: 'clamp(140px, 22%, 200px)', minHeight: 'clamp(180px, 25vw, 260px)' }}
              >
                {hodPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={hodPhoto}
                    alt={d.hod.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: '50% 12%' }}
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'linear-gradient(160deg, #1F6B24 0%, #2d8b55 100%)' }}
                  >
                    <span className="font-sans font-black text-white text-[2.2rem] tracking-wider opacity-90">
                      {initials}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col justify-center gap-4 p-7 md:p-9 flex-1 min-w-0">
                <div
                  className="font-mono text-[0.62rem] font-extrabold tracking-[0.2em] uppercase"
                  style={{ color: 'var(--primary)' }}
                >
                  {t.hodCaption}
                </div>
                <blockquote
                  className="font-display italic leading-[1.85] text-foreground/82"
                  style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.1rem)' }}
                >
                  &ldquo;{message}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-1">
                  <div className="h-px w-8 rounded-full" style={{ background: 'var(--primary)', opacity: 0.5 }} />
                  <div>
                    <p className="font-sans font-bold text-foreground text-[0.9rem] leading-snug">{d.hod.name}</p>
                    <p className="font-mono text-[0.67rem] text-muted tracking-wide">{d.hod.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Introduction paragraph (if available) */}
      {data.introduction && (
        <p className="mt-6 text-foreground/80 leading-[1.85] text-[0.96rem] max-w-[860px]">
          {data.introduction}
        </p>
      )}

      {/* Vision and Mission */}
      <SubHeading id="vm">{t.visionMissionHeading}</SubHeading>
      <div className="grid md:grid-cols-2 gap-6">
        <AccentCard title={t.visionTitle}>
          <p className="text-foreground/85 leading-[1.75] text-[0.96rem]">{data.vision}</p>
        </AccentCard>
        <AccentCard title={t.missionTitle}>
          <ul className="space-y-2.5">
            {data.mission.map((m, i) => (
              <li key={i} className="flex items-start gap-3 text-foreground/85 leading-[1.7] text-[0.95rem]">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                {m}
              </li>
            ))}
          </ul>
        </AccentCard>
      </div>

      {/* Innovative Teaching */}
      <SubHeading id="teaching">{t.teachingHeading}</SubHeading>
      <p className="text-foreground/80 leading-[1.85] text-[0.96rem] max-w-[860px]">
        {data.teachingMethodology}
      </p>

      {/* History */}
      <div className="mt-12 space-y-3">
        <Accordion id="history" title={t.historyHeading} autoToggle>
          <p className="text-foreground/80 leading-[1.75] text-[0.94rem]">
            {data.history}
          </p>
          {data.intakeGrowth && data.intakeGrowth.length > 0 && (
            <DeptIntakeChart data={data.intakeGrowth} title={t.intakeTitle} tagline={t.intakeTagline} unit={t.intakeUnit} />
          )}
        </Accordion>

        {/* Labs */}
        {data.labs.length > 0 && (
          <Accordion id="labs" title={fillText(t.labsHeading, { count: data.labs.length })} autoToggle>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {data.labs.map((lab, i) => (
                <div
                  key={i}
                  className="rounded-lg p-4 border-l-[3px] border-secondary hover:border-primary hover:-translate-y-1 hover:shadow-card-soft transition-all duration-300"
                  style={{ backgroundColor: '#f9f8f5' }}
                >
                  <div className="font-sans font-bold text-foreground text-[0.88rem] leading-tight">{lab.name}</div>
                  <div className="mt-1 text-muted text-[0.78rem] leading-snug">{lab.desc}</div>
                </div>
              ))}
            </div>
          </Accordion>
        )}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 2 — OBJECTIVES
   ═════════════════════════════════════════════════════════ */

function ObjectivesPanel({ d, data, t }: PanelProps) {
  return (
    <div>
      <PanelHeading id="peos">{t.peosHeading}</PanelHeading>
      <div className="mt-8 grid md:grid-cols-3 gap-5">
        {data.peos.map((p, i) => (
          <div
            key={i}
            className="rounded-xl bg-white p-7 shadow-card-soft border-t-[3px] border-t-secondary hover:border-t-primary hover:-translate-y-1 hover:shadow-card-strong transition-all duration-300 text-center"
          >
            <div className="font-mono font-extrabold text-[0.7rem] tracking-[0.14em] uppercase text-secondary mb-3">
              {p.id}
            </div>
            <p className="text-foreground/85 leading-[1.7] text-[0.95rem]">{p.text}</p>
          </div>
        ))}
      </div>

      <SubHeading id="obe">{t.obeHeading}</SubHeading>
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h4 className="font-sans font-extrabold text-[0.82rem] tracking-[0.08em] uppercase text-secondary mb-3">
            {d.level === 'pg' ? t.obePgTitle : t.obeUgTitle}
          </h4>
          <ul className="space-y-0">
            {t.obeItems.map((item, i) => (
              <li
                key={i}
                className="group py-2.5 pl-5 border-b border-foreground/[0.06] text-foreground/85 text-[0.92rem] relative cursor-default transition-all duration-200 hover:translate-x-1.5 hover:text-foreground"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-[18px] w-1.5 h-1.5 rounded-full bg-primary transition-transform duration-200 group-hover:scale-150"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SubHeading id="handbook">{t.handbookHeading}</SubHeading>
      <div className="max-w-[500px] rounded-xl bg-white p-7 shadow-card-soft">
        <h3 className="font-sans font-extrabold text-foreground text-xl mb-2">{t.handbookTitle}</h3>
        <p className="text-muted leading-relaxed text-[0.94rem]">
          {t.handbookBody}
        </p>
        <p className="mt-4 text-sm text-muted">{t.handbookContact} <a href={`mailto:${t.handbookEmail}`} className="text-primary hover:underline">{t.handbookEmail}</a>.</p>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 3 — FACULTY PROFILES
   ═════════════════════════════════════════════════════════ */

function FacultyPanel({ d, data, t, faculty: newFaculty }: FacultyPanelProps) {
  const subjectMap = data.facultySubjects;
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  // Fall back to old data only if no new records exist for this dept
  const useNew = newFaculty.length > 0;

  if (useNew) {
    const subjects = subjectMap ? Array.from(new Set(Object.values(subjectMap))).sort() : [];
    const visibleFaculty = subjectMap && subjectFilter !== 'all'
      ? newFaculty.filter((f) => subjectMap[f.slug] === subjectFilter)
      : newFaculty;

    return (
      <div>
        <PanelHeading id="all-faculty">{t.facultyHeading}</PanelHeading>
        <p className="mt-6 text-muted max-w-[700px] leading-relaxed">
          {t.facultyIntro} <strong className="text-foreground">{newFaculty.length}</strong>.
        </p>

        {subjects.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-4 py-1.5 rounded-full font-sans font-bold text-[0.8rem] transition-all ${
                subjectFilter === 'all' ? 'bg-primary text-white' : 'bg-subtle/40 text-muted hover:text-foreground'
              }`}
            >
              {t.allSubjects}
            </button>
            {subjects.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubjectFilter(s)}
                className={`px-4 py-1.5 rounded-full font-sans font-bold text-[0.8rem] transition-all ${
                  subjectFilter === s ? 'bg-primary text-white' : 'bg-subtle/40 text-muted hover:text-foreground'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {visibleFaculty.map((f: FacultyProfile) => {
            const initials = getInitials(f.name);
            const linked = hasProfile(f);
            const cardClass =
              'group relative aspect-[3/4] rounded-xl overflow-hidden shadow-card-soft hover:shadow-card-strong transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2';
            const cardStyle = { background: 'linear-gradient(135deg, #2a2f40, #3a4050)' };
            const inner = (
              <>
                {f.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={f.image}
                    alt={f.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-400 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center font-sans font-black text-4xl text-white/35 group-hover:opacity-0 transition-opacity">
                    {initials}
                  </div>
                )}

                {/* Bottom name strip */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white group-hover:opacity-0 transition-opacity">
                  <div className="font-sans font-bold text-[0.84rem] leading-tight line-clamp-2">{f.name}</div>
                  <div className="text-white/65 text-[0.66rem] mt-0.5">{f.designation}</div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-ink/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center text-center p-5">
                  <div>
                    <div className="font-sans font-bold text-white text-[0.98rem] leading-tight">{f.name}</div>
                    <div className="mt-1 text-white/55 text-[0.7rem]">{f.designation}</div>
                    {f.specialization.length > 0 && (
                      <div className="mt-3 font-mono font-bold text-primary text-[0.7rem] tracking-[0.04em] leading-snug">
                        {f.specialization.slice(0, 2).join(' · ')}
                      </div>
                    )}
                    {linked && (
                      <div className="mt-5 inline-block px-4 py-1.5 rounded-md border border-white/30 text-white text-[0.7rem] font-bold">
                        {t.viewProfile}
                      </div>
                    )}
                  </div>
                </div>
              </>
            );
            return linked ? (
              <Link key={f.slug} href={`/faculty/${f.slug}`} className={cardClass} style={cardStyle} aria-label={`View profile of ${f.name}`}>
                {inner}
              </Link>
            ) : (
              <div key={f.slug} className={cardClass} style={cardStyle}>{inner}</div>
            );
          })}
        </div>
      </div>
    );
  }

  // Legacy fallback for departments without new data yet
  const faculty = data.faculty.length > 0
    ? data.faculty
    : [{ name: d.hod.name, role: 'Head of Department', specialization: d.short }];

  return (
    <div>
      <PanelHeading id="all-faculty">{t.facultyHeading}</PanelHeading>
      <p className="mt-6 text-muted max-w-[700px] leading-relaxed">
        {t.facultyIntro} <strong className="text-foreground">{faculty.length}</strong>.
      </p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {faculty.map((f) => {
          const initials = getInitials(f.name);
          return (
            <div
              key={f.name + f.role}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer shadow-card-soft hover:shadow-card-strong transition-shadow duration-300"
              style={{ background: 'linear-gradient(135deg, #2a2f40, #3a4050)' }}
            >
              {f.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={f.photo}
                  alt={f.name}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-400 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center font-sans font-black text-4xl text-white/35 group-hover:opacity-0 transition-opacity">
                  {initials}
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white group-hover:opacity-0 transition-opacity">
                <div className="font-sans font-bold text-[0.84rem] leading-tight line-clamp-2">{f.name}</div>
                <div className="text-white/65 text-[0.66rem] mt-0.5">{f.role}</div>
              </div>
              <div className="absolute inset-0 bg-ink/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center text-center p-5">
                <div>
                  <div className="font-sans font-bold text-white text-[0.98rem] leading-tight">{f.name}</div>
                  <div className="mt-1 text-white/55 text-[0.7rem]">{f.role}</div>
                  {f.specialization && (
                    <div className="mt-3 font-mono font-bold text-primary text-[0.7rem] tracking-[0.04em] leading-snug">
                      {f.specialization}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 4 — ACADEMICS
   ═════════════════════════════════════════════════════════ */

const pdfFor = (docs: SyllabusDocuments, program: string, regulation: string) =>
  docs.completePdfs.find((p) => p.program === program && p.regulation === regulation && p.pdf)?.pdf;

// The Department of Humanities and Sciences teaches the shared first year of
// every B.Tech branch — its own curriculum is each branch's Year 1 (semesters
// 1 and 2), not a syllabus of its own.
function FreshmanCurriculumPanel({ curriculum: t, documents, syllabus }: CurriculumProps) {
  const [branch, setBranch] = useState(t.branches[0]?.program ?? '');
  const coursesOf = (regulation: string, sem: number) => syllabus[branch]?.[regulation]?.[sem] ?? [];

  const allRegsWithData = documents.regulations.filter((r) =>
    [1, 2].some((sem) => coursesOf(r.slug, sem).length > 0)
  );
  // Show only the most recent regulation for the freshman department
  const regsWithData = allRegsWithData.slice(0, 1);
  const [activeReg, setActiveReg] = useState(regsWithData[0]?.slug ?? 'r25');
  const effectiveReg = regsWithData.some((r) => r.slug === activeReg) ? activeReg : (regsWithData[0]?.slug ?? 'r25');

  const semesters = [1, 2].map((semNum) => ({
    semNum,
    courses: coursesOf(effectiveReg, semNum),
  })).filter((s) => s.courses.length > 0);

  const activeBranch = t.branches.find((b) => b.program === branch);
  const pdfHref = pdfFor(documents, branch, effectiveReg);

  return (
    <div>
      <PanelHeading id="syllabus-pdfs">{t.heading}</PanelHeading>
      <p className="mt-6 text-muted max-w-[760px] leading-relaxed text-[0.94rem]">
        {t.firstYearIntro}
      </p>

      <SubHeading>{t.branchHeading}</SubHeading>
      <div className="flex flex-wrap gap-2 mb-8">
        {t.branches.map((b, i) => (
          <button
            key={i}
            onClick={() => setBranch(b.program)}
            className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${
              branch === b.program
                ? 'bg-primary text-white border-primary'
                : 'bg-white border-border text-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {b.code}
          </button>
        ))}
      </div>

      {activeBranch && (
        <p className="text-muted text-[0.88rem] mb-8">
          {t.showingBefore} <strong className="text-foreground">{activeBranch.label}</strong> {t.showingAfter}
        </p>
      )}

      {pdfHref && (
        <div className="mb-8 flex flex-col gap-4 rounded-xl bg-white p-5 md:p-6 shadow-card-soft border-l-[3px] border-secondary sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="font-sans font-bold text-foreground text-[1rem]">
              {fillText(t.firstYearPdfTitle, { branch: activeBranch?.code ?? '' })}
            </div>
            <div className="mt-0.5 text-muted text-[0.82rem]">{t.firstYearPdfMeta}</div>
          </div>
          <div className="flex flex-shrink-0 items-center gap-3">
            <a
              href={pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-primary px-5 py-2.5 font-sans font-bold text-[0.86rem] text-primary transition-colors hover:bg-primary/[0.06]"
            >
              {t.view}
            </a>
            <a
              href={pdfHref}
              download
              className="inline-flex items-center justify-center rounded-lg bg-secondary px-5 py-2.5 font-sans font-bold text-[0.86rem] text-white transition-colors hover:bg-secondary-pressed"
            >
              {t.download}
            </a>
          </div>
        </div>
      )}

      <SubHeading id="syllabus-inline">{t.firstYearHeading}</SubHeading>
      <div className="flex flex-wrap gap-2 mb-8">
        {regsWithData.map((r) => (
          <button
            key={r.slug}
            onClick={() => setActiveReg(r.slug)}
            className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${
              effectiveReg === r.slug
                ? 'bg-primary text-white border-primary'
                : 'bg-white border-border text-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {r.code}
          </button>
        ))}
      </div>

      {semesters.length === 0 ? (
        <p className="text-muted text-[0.92rem]">
          {fillText(t.subjectsEmpty, { regulation: effectiveReg.toUpperCase() })}
        </p>
      ) : (
        <div className="space-y-10">
          {semesters.map(({ semNum, courses }) => (
            <div key={semNum}>
              <p className="font-mono text-[0.62rem] font-bold tracking-[0.18em] uppercase text-primary mb-1">
                {fillText(t.yearSemester, { year: 1, semester: semNum })}
              </p>
              <h4 className="font-sans font-extrabold text-foreground text-lg tracking-tight mb-4">
                {fillText(t.semesterTitle, { semester: semNum })}
              </h4>
              <div className="overflow-x-auto overflow-hidden rounded-xl border border-border bg-white">
                <table className="w-full text-left text-[0.9rem]">
                  <thead className="bg-warm-light/50">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted">{t.codeColumn}</th>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted">{t.subjectColumn}</th>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted text-right">{t.pdfColumn}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c, i) => (
                      <tr key={`${c.code}-${i}`} className="border-t border-border hover:bg-warm-light/40 transition-colors">
                        <td className="px-4 py-3 font-bold text-foreground whitespace-nowrap align-top">{c.code}</td>
                        <td className="px-4 py-3">
                          <a
                            href={c.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-foreground hover:text-primary hover:underline"
                          >
                            {c.title}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <a
                            href={c.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[0.72rem] font-bold text-primary hover:underline"
                          >
                            {t.viewSubject}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MbaCurriculumPanel({ curriculum: t }: CurriculumProps) {
  return (
    <div>
      <PanelHeading id="syllabus-pdfs">{t.heading}</PanelHeading>

      <SubHeading>{t.mbaHeading}</SubHeading>
      <div className="flex flex-col gap-4 rounded-xl bg-white p-5 md:p-6 shadow-card-soft border-l-[3px] border-secondary transition-all hover:-translate-y-0.5 hover:shadow-card-strong sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="font-sans font-bold text-foreground text-[1rem]">{t.mbaTitle}</div>
          <div className="mt-0.5 text-muted text-[0.82rem]">{t.mbaMeta}</div>
        </div>
        <a
          href={t.mbaFile}
          download
          className="inline-flex flex-shrink-0 items-center justify-center rounded-lg bg-secondary px-5 py-2.5 font-sans font-bold text-[0.86rem] text-white transition-colors hover:bg-secondary-pressed"
        >
          {t.download}
        </a>
      </div>
    </div>
  );
}

function AcademicsPanel({ d, ...props }: CurriculumProps & { d: Department }) {
  const { curriculum: t, documents, syllabus } = props;
  const { regulations } = documents;
  const coursesOf = (regulation: string, sem: number) => syllabus[d.slug]?.[regulation]?.[sem] ?? [];
  const availableRegs = regulations.filter((r) => pdfFor(documents, d.slug, r.slug));
  const regsForCatalog = availableRegs.length ? availableRegs : regulations;

  // Regulations that actually have per-subject data
  const regsWithData = regulations.filter((r) =>
    [1, 2, 3, 4, 5, 6, 7, 8].some((sem) => coursesOf(r.slug, sem).length > 0)
  );

  const [activeReg, setActiveReg] = useState(regsWithData[0]?.slug ?? regsForCatalog[0]?.slug ?? 'r25');

  if (d.slug === 'hs') return <FreshmanCurriculumPanel {...props} />;
  if (d.slug === 'mba') return <MbaCurriculumPanel {...props} />;

  const semesters = Array.from({ length: 8 }, (_, i) => {
    const semNum = i + 1;
    return { semNum, courses: coursesOf(activeReg, semNum) };
  }).filter((s) => s.courses.length > 0);

  return (
    <div>
      <PanelHeading id="syllabus-pdfs">{t.heading}</PanelHeading>

      {/* ── Syllabus PDFs ── */}
      <SubHeading>{t.pdfsHeading}</SubHeading>
      {availableRegs.length === 0 ? (
        <p className="text-muted leading-relaxed text-[0.92rem]">
          {t.pdfsEmpty}
        </p>
      ) : (
        <div className="space-y-4">
          {availableRegs.map((r) => {
            const pdfHref = pdfFor(documents, d.slug, r.slug);
            return (
              <div
                key={r.slug}
                className="flex flex-col gap-4 rounded-xl bg-white p-5 md:p-6 shadow-card-soft border-l-[3px] border-secondary transition-all hover:-translate-y-0.5 hover:shadow-card-strong sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="font-sans font-bold text-foreground text-[1rem]">{fillText(t.completeSyllabus, { regulation: r.code })}</div>
                  <div className="mt-0.5 text-muted text-[0.82rem]">{r.label}</div>
                </div>
                <div className="flex flex-shrink-0 items-center gap-3">
                  <a
                    href={pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-primary px-5 py-2.5 font-sans font-bold text-[0.86rem] text-primary transition-colors hover:bg-primary/[0.06]"
                  >
                    {t.view}
                  </a>
                  <a
                    href={pdfHref}
                    download
                    className="inline-flex items-center justify-center rounded-lg bg-secondary px-5 py-2.5 font-sans font-bold text-[0.86rem] text-white transition-colors hover:bg-secondary-pressed"
                  >
                    {t.download}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Online Course Catalog ── */}
      <SubHeading id="catalog">{t.catalogHeading}</SubHeading>
      <div className="space-y-4">
        {regsForCatalog.map((r) => (
          <Link
            key={r.slug}
            href={`/departments/syllabus/${d.slug}/${r.slug}`}
            className="group flex items-center justify-between gap-4 rounded-xl bg-white p-5 md:p-6 shadow-card-soft border-l-[3px] border-secondary transition-all hover:-translate-y-0.5 hover:shadow-card-strong"
          >
            <div className="min-w-0">
              <div className="font-sans font-bold text-foreground text-[1rem]">{fillText(t.catalogTitle, { regulation: r.code })}</div>
              <div className="mt-0.5 text-muted text-[0.82rem]">{fillText(t.catalogMeta, { regulation: r.label })}</div>
            </div>
            <span className="inline-flex flex-shrink-0 items-center gap-2 font-mono text-[0.76rem] font-bold text-primary transition-all group-hover:gap-3">
              {t.catalogOpen}
            </span>
          </Link>
        ))}
      </div>

      {/* ── Inline Syllabus ── */}
      <SubHeading id="syllabus-inline">{t.subjectsHeading}</SubHeading>

      {/* Regulation pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {regsWithData.map((r) => (
          <button
            key={r.slug}
            onClick={() => setActiveReg(r.slug)}
            className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${
              activeReg === r.slug
                ? 'bg-primary text-white border-primary'
                : 'bg-white border-border text-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {r.code}
          </button>
        ))}
      </div>

      {semesters.length === 0 ? (
        <p className="text-muted text-[0.92rem]">
          {fillText(t.subjectsEmpty, { regulation: activeReg.toUpperCase() })}
        </p>
      ) : (
        <div className="space-y-10">
          {semesters.map(({ semNum, courses }) => (
            <div key={semNum}>
              <p className="font-mono text-[0.62rem] font-bold tracking-[0.18em] uppercase text-primary mb-1">
                {fillText(t.yearSemester, { year: Math.ceil(semNum / 2), semester: ((semNum - 1) % 2) + 1 })}
              </p>
              <h4 className="font-sans font-extrabold text-foreground text-lg tracking-tight mb-4">
                {fillText(t.semesterTitle, { semester: semNum })}
              </h4>
              <div className="overflow-x-auto overflow-hidden rounded-xl border border-border bg-white">
                <table className="w-full text-left text-[0.9rem]">
                  <thead className="bg-warm-light/50">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted">{t.codeColumn}</th>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted">{t.subjectColumn}</th>
                      <th className="px-4 py-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase text-muted text-right">{t.pdfColumn}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c, i) => (
                      <tr key={`${c.code}-${i}`} className="border-t border-border hover:bg-warm-light/40 transition-colors">
                        <td className="px-4 py-3 font-bold text-foreground whitespace-nowrap align-top">{c.code}</td>
                        <td className="px-4 py-3">
                          <a
                            href={c.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-foreground hover:text-primary hover:underline"
                          >
                            {c.title}
                          </a>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <a
                            href={c.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[0.72rem] font-bold text-primary hover:underline"
                          >
                            {t.viewSubject}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 5 — ACHIEVEMENTS
   ═════════════════════════════════════════════════════════ */

function AchievementsPanel({ data, t }: PublicPanelProps) {
  const [view, setView] = useState<'student' | 'faculty'>('student');

  const studentItems = data.studentAchievements;

  const facultyItems = data.publications && data.publications.length
    ? data.publications.slice(0, 4).map((p) => ({
        title: p.title,
        desc: `${p.authors} — ${p.journal} (${p.year})`,
      }))
    : [];

  const items = view === 'student' ? studentItems : facultyItems;

  return (
    <div>
      <PanelHeading id="achieve">{t.achievementsHeading}</PanelHeading>

      <div className="mt-6 inline-flex rounded-full bg-subtle/40 p-1 gap-1">
        {(['student', 'faculty'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={`px-5 py-2 rounded-full font-sans font-bold text-[0.82rem] transition-all duration-200 ${
              view === v ? 'bg-primary text-white shadow-card-soft' : 'text-muted hover:text-foreground'
            }`}
          >
            {v === 'student' ? t.studentAchievements : t.facultyAchievements}
          </button>
        ))}
      </div>

      {items.length > 0 ? (
        <div className="mt-8 grid sm:grid-cols-2 gap-5 max-w-[900px]">
          {items.map((a, i) => (
            <div
              key={i}
              className="rounded-xl bg-white p-6 shadow-card-soft border-l-[3px] border-primary hover:-translate-y-1 hover:shadow-card-strong transition-all"
            >
              <h4 className="font-sans font-bold text-foreground text-[0.98rem] mb-1.5">{a.title}</h4>
              <p className="text-muted text-[0.88rem] leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-muted leading-relaxed max-w-[720px]">
          {data.publicationsNote || t.achievementsEmpty}
        </p>
      )}

      <SubHeading id="honour">{t.honourHeading}</SubHeading>
      {data.rollOfHonour && data.rollOfHonour.length > 0 ? (
        <div className="max-w-[720px] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[0.72rem] font-sans font-extrabold tracking-[0.08em] uppercase text-muted border-b border-foreground/10">
                <th className="py-2 pr-4">{t.honourYear}</th>
                <th className="py-2 pr-4">{t.honourName}</th>
                <th className="py-2 pr-4">{t.honourAchievement}</th>
                <th className="py-2">{t.honourScore}</th>
              </tr>
            </thead>
            <tbody>
              {data.rollOfHonour.map((h, i) => (
                <tr key={i} className="border-b border-foreground/[0.06] text-[0.9rem]">
                  <td className="py-2.5 pr-4 text-muted">{h.year}</td>
                  <td className="py-2.5 pr-4 font-sans font-semibold text-foreground">{h.name}</td>
                  <td className="py-2.5 pr-4 text-foreground/80">{h.achievement}</td>
                  <td className="py-2.5 font-sans font-bold text-primary">{h.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted leading-relaxed max-w-[720px]">
          {t.honourEmpty}
        </p>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 5b — PUBLICATIONS AND RESEARCH
   ═════════════════════════════════════════════════════════ */

function PublicationsPanel({ data, t }: PublicPanelProps) {
  const pubs = data.publications ?? [];
  const years = Array.from(new Set(pubs.map((p) => p.year))).sort((a, b) => Number(b) - Number(a));
  const [year, setYear] = useState<string>('all');
  const filtered = year === 'all' ? pubs : pubs.filter((p) => p.year === year);

  return (
    <div>
      <PanelHeading id="pubs">{t.publicationsHeading}</PanelHeading>

      {pubs.length > 0 ? (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setYear('all')}
              className={`px-4 py-1.5 rounded-full font-sans font-bold text-[0.8rem] transition-all ${
                year === 'all' ? 'bg-primary text-white' : 'bg-subtle/40 text-muted hover:text-foreground'
              }`}
            >
              {t.publicationsAll}
            </button>
            {years.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`px-4 py-1.5 rounded-full font-sans font-bold text-[0.8rem] transition-all ${
                  year === y ? 'bg-primary text-white' : 'bg-subtle/40 text-muted hover:text-foreground'
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4 max-w-[820px]">
            {filtered.map((p, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-5 shadow-card-soft border-l-[3px] border-secondary hover:-translate-y-0.5 hover:shadow-card-strong transition-all flex items-start justify-between gap-4"
              >
                <div>
                  <h4 className="font-sans font-bold text-foreground text-[0.95rem] leading-snug mb-1.5">{p.title}</h4>
                  <p className="text-muted text-[0.82rem] mb-1">{p.authors}</p>
                  <p className="text-secondary text-[0.82rem] font-semibold">{p.journal}</p>
                </div>
                <span className="flex-shrink-0 font-mono text-[0.72rem] font-extrabold text-muted">{p.year}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-8 text-muted leading-relaxed max-w-[720px]">
          {data.publicationsNote || t.publicationsEmpty}
        </p>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 5c — INTERNSHIPS AND PLACEMENTS
   ═════════════════════════════════════════════════════════ */

function StatTiles({ stats }: { stats: { label: string; value: string }[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[720px]">
      {stats.map((s, i) => (
        <div key={i} className="rounded-xl bg-white p-5 shadow-card-soft text-center">
          <div className="font-sans font-black text-primary text-[1.5rem] leading-none">{s.value}</div>
          <div className="mt-2 text-muted text-[0.72rem] font-semibold uppercase tracking-[0.06em]">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function PlacementsPanel({ data, t }: PublicPanelProps) {
  return (
    <div>
      <PanelHeading id="placement-stats">{t.placementsHeading}</PanelHeading>

      {data.placementStats && data.placementStats.length > 0 && (
        <>
          <SubHeading>{t.placementHighlights}</SubHeading>
          <StatTiles stats={data.placementStats} />
          {data.placementNote && (
            <p className="mt-5 text-muted leading-relaxed max-w-[720px]">{data.placementNote}</p>
          )}
        </>
      )}

      <SubHeading id="intern-stats">{t.internshipsHeading}</SubHeading>
      {data.internStats && data.internStats.length > 0 && <StatTiles stats={data.internStats} />}

      {data.internships && data.internships.length > 0 && (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[900px]">
          {data.internships.map((it, i) => (
            <div
              key={i}
              className="rounded-xl bg-white p-5 shadow-card-soft border-l-[3px] border-primary hover:-translate-y-1 hover:shadow-card-strong transition-all"
            >
              <h4 className="font-sans font-bold text-foreground text-[0.95rem] mb-1">{it.company}</h4>
              <p className="text-muted text-[0.8rem] mb-2">{it.type}</p>
              <p className="text-[0.82rem] font-sans font-semibold text-secondary">
                {fillText(t.internshipCount, { count: it.students, year: it.year })}
              </p>
            </div>
          ))}
        </div>
      )}

      {data.internList && data.internList.length > 0 && (
        <ul className="mt-6 space-y-2.5 max-w-[820px]">
          {data.internList.map((li, i) => (
            <li key={i} className="flex items-start gap-3 text-foreground/85 leading-[1.7] text-[0.92rem]">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              {li}
            </li>
          ))}
        </ul>
      )}

      {data.internNote && (
        <p className="mt-6 text-muted leading-relaxed max-w-[720px]">{data.internNote}</p>
      )}

      <p className="mt-8 text-muted leading-relaxed max-w-[720px]">
        {t.placementsMore}{' '}
        <Link href={t.placementsMoreUrl} className="text-primary font-semibold hover:underline">
          {t.placementsMoreLink}
        </Link>
        .
      </p>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 5d — MOUs
   ═════════════════════════════════════════════════════════ */

function MousPanel({ data, t }: PublicPanelProps) {
  const mous = data.mous ?? [];

  return (
    <div>
      <PanelHeading id="mous">{t.mousHeading}</PanelHeading>
      <p className="mt-6 text-muted leading-relaxed max-w-[820px]">
        {t.mousIntro}
      </p>

      {mous.length > 0 ? (
        <div className="mt-8 grid sm:grid-cols-2 gap-5 max-w-[900px]">
          {mous.map((m, i) => {
            return (
              <div
                key={i}
                className="group relative rounded-xl bg-white p-6 shadow-card-soft border-l-[3px] border-secondary hover:-translate-y-1 hover:shadow-card-strong transition-all overflow-hidden"
              >
                {/* Brand logo — top-right, quiet, colored, saturates on hover */}
                {m.logo && (
                  <div className="absolute top-4 right-4 h-8 md:h-9 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.logo}
                      alt={m.name}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                )}
                <h4 className={`font-sans font-bold text-foreground text-[0.98rem] mb-1.5 ${m.logo ? 'pr-24' : ''}`}>{m.name}</h4>
                <p className="text-muted text-[0.88rem] leading-relaxed">{m.domain}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-8 text-muted leading-relaxed max-w-[720px]">
          {data.mouNote || t.mousEmpty}
        </p>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════════════════
   Panel 6 — COMMITTEES
   ═════════════════════════════════════════════════════════ */

function CommitteesPanel({ data, t }: PublicPanelProps) {
  const committees = data.committees ?? [];

  return (
    <div>
      <PanelHeading>{t.committeesHeading}</PanelHeading>
      <div className="mt-8 space-y-5">
        {committees.map((c, i) => (
          <div
            key={i}
            id={i === 0 ? 'dac' : i === 1 ? 'pac' : 'experts'}
            className="rounded-xl bg-white p-7 shadow-card-soft border-l-[3px] border-secondary scroll-mt-[220px]"
          >
            <div className="font-mono text-[0.7rem] font-extrabold tracking-[0.14em] uppercase text-secondary mb-2">
              {c.tag}
            </div>
            <h3 className="font-sans font-extrabold text-foreground text-xl">{c.name}</h3>
            {c.members && c.members.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {c.members.map((m, j) => (
                  <li key={j} className="flex items-start gap-3 text-foreground/85 text-[0.93rem] leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-muted leading-relaxed">
                {t.committeeNote}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
