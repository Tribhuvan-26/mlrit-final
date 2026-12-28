'use client';


import { asText } from '@/lib/content/values';import { Fragment, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/motion/Reveal';
import SideQuickNav, { type NavItem } from '@/components/SideQuickNav';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import type { COUNSELLING } from '@/lib/content/pages/admissions-data-guides';

type Data = typeof COUNSELLING;

const telLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

// ── Cutoff PDF Download Card ────────────────────────────────────────────────
function CutoffPDFViewer({ data }: { data: Data }) {
  return (
    <div className="rounded-2xl border border-border bg-warm-light p-5 md:p-8 shadow-card-soft flex flex-col sm:flex-row items-center gap-4 md:gap-6">
      <div className="w-14 h-14 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
          <path d="M13 3v13m-5-5 5 5 5-5M3 21h20" stroke="#01741f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="flex-1 text-center sm:text-left">
        <p className="font-sans font-extrabold text-foreground text-[1rem]">{data.cutoffCardTitle}</p>
        <p className="text-muted text-[0.88rem] mt-0.5">{data.cutoffCardText}</p>
      </div>
      <a
        href={data.cutoffPdf}
        download={data.cutoffDownloadName}
        className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-white font-bold text-sm hover:bg-secondary-hover transition-all shadow-[0_4px_16px_rgba(1,116,31,0.25)] hover:scale-105"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
          <path d="M7.5 2v8m-3-3 3 3 3-3M1.5 13h12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {data.cutoffButton}
      </a>
    </div>
  );
}

// ── Accordion primitives ───────────────────────────────────────────────────
function AccordionItem({
  id,
  title,
  children,
  open,
  onToggle,
  accent = false,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  accent?: boolean;
}) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${open ? 'border-secondary/40 bg-green-50/60' : 'border-border bg-white'}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4 text-left"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className={`font-sans font-semibold text-[0.98rem] transition-colors ${open ? 'text-secondary' : 'text-foreground'}`}>
          {accent && <span className="inline-block w-2 h-2 rounded-full bg-secondary mr-3 shrink-0 align-middle" />}
          {title}
        </span>
        <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${open ? 'bg-secondary text-white rotate-180' : 'bg-border text-muted'}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>
      <div
        style={{ maxHeight: open ? '800px' : '0', overflow: 'hidden', transition: 'max-height 0.4s cubic-bezier(0.16,1,0.3,1)' }}
      >
        <div className="px-4 pb-4 md:px-6 md:pb-5 text-muted text-[0.93rem] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

type SectionId = string | null;

export default function CounsellingPageView({ content, data, navItems }: {
  content: Record<string, unknown>; data: Data; navItems: NavItem[];
}) {
  const copy = (key: string, fallback: string) => asText(content[key], fallback);

  // The notes under the first three schedules were editable before the schedules were.
  const scheduleNotes = [
    copy('datesAreIndicativeRefer', 'Dates are indicative. Refer to the official AP/TS EAMCET counselling website for confirmed schedules.'),
    copy('referToTheOfficial', 'Refer to the official AP ICET / TS ICET website for confirmed schedules.'),
    copy('gateQualifiedCandidatesMay', 'GATE qualified candidates may also be considered for direct admission subject to seat availability.'),
  ];
  const [openStep, setOpenStep]  = useState<SectionId>(null);
  const [openSched, setOpenSched] = useState<SectionId>(null);
  const [openDoc, setOpenDoc]     = useState<SectionId>(null);

  const toggle = (current: SectionId, id: string, setter: (v: SectionId) => void) =>
    setter(current === id ? null : id);

  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Counselling"
        title="Admission process &"
        italic="counselling guide."
        dek="Everything you need to know about web counselling, required documents and important dates for joining MLRIT."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Counselling' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/counselling" />

      <div className="bg-warm-light min-h-screen">
        <div className="lg:flex lg:gap-0 items-start">
          <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
            <div className="pt-12 pl-6">
              <SideQuickNav items={navItems} />
            </div>
          </aside>
          <div className="flex-1 min-w-0 py-10 md:py-14">
            <div className="max-w-[960px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col gap-10 md:gap-16">

              {/* ── Admission Process ──────────────────────────────────────── */}
              <Reveal preset="up">
                <section id="process">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-2">{copy('admissionProcess', 'Admission Process')}</h2>
                  <p className="text-muted text-[0.93rem] mb-6">{copy('stepByStepWalkthrough', 'Step-by-step walkthrough from application to confirmation.')}</p>
                  <div className="flex flex-col gap-3">
                    {data.steps.map((s, i) => (
                      <AccordionItem
                        key={i}
                        id={`step${i}`}
                        title={s.title}
                        open={openStep === `step${i}`}
                        onToggle={() => toggle(openStep, `step${i}`, setOpenStep)}
                      >
                        {s.body}
                      </AccordionItem>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* ── Counselling Schedule ───────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <section id="schedule">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-2">{copy('counsellingSchedule', 'Counselling Schedule')}</h2>
                  <p className="text-muted text-[0.93rem] mb-6">{copy('indicativeDatesForAp', 'Indicative dates for AP/TS state counselling rounds in 2025.')}</p>
                  <div className="flex flex-col gap-3">
                    {data.schedules.map((s, i) => (
                      <AccordionItem
                        key={i}
                        id={`sched${i}`}
                        title={s.title}
                        open={openSched === `sched${i}`}
                        onToggle={() => toggle(openSched, `sched${i}`, setOpenSched)}
                      >
                        <div className="space-y-3">
                          {s.rounds.map((r, j) => (
                            <div key={j} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                              <span className="font-sans font-semibold text-foreground text-sm">{r.round}</span>
                              <span className="font-mono text-[0.8rem] text-muted">{r.dates}</span>
                            </div>
                          ))}
                          {(s.note || scheduleNotes[i]) && <p className="text-[0.85rem] text-muted pt-2">{s.note || scheduleNotes[i]}</p>}
                        </div>
                      </AccordionItem>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* ── Required Documents ────────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <section id="documents">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-2">{copy('requiredDocuments', 'Required Documents')}</h2>
                  <p className="text-muted text-[0.93rem] mb-6">{copy('carryOriginalsAndOne', 'Carry originals and one set of photocopies on the day of verification.')}</p>
                  <div className="flex flex-col gap-3">
                    {data.documents.map((d, i) => (
                      <AccordionItem
                        key={i}
                        id={`doc${i}`}
                        title={d.title}
                        open={openDoc === `doc${i}`}
                        onToggle={() => toggle(openDoc, `doc${i}`, setOpenDoc)}
                        accent
                      >
                        <ul className="space-y-2">
                          {d.items.map((item, j) => (
                            <li key={j} className="flex items-start gap-2">
                              <span className="mt-1 w-4 h-4 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden>
                                  <path d="M1.5 4.5l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionItem>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* ── Cutoff Ranks 2024–25 ──────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <section id="cutoff">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-2">{copy('cutoffRanks202425', 'Cutoff Ranks 2024–25')}</h2>
                  <p className="text-muted text-[0.9rem] mb-5">
                    {data.cutoffText}
                  </p>

                  {/* PDF Tab Viewer */}
                  <CutoffPDFViewer data={data} />
                </section>
              </Reveal>

              {/* ── Important Instructions ─────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <section id="instructions">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-6">{copy('importantInstructions', 'Important Instructions')}</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {data.instructions.map((inst, i) => (
                      <div key={i} className="bg-white border border-border rounded-xl p-5 shadow-card-soft flex gap-4">
                        <span className="mt-0.5 w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-sm">
                          {i + 1}
                        </span>
                        <p className="text-muted text-[0.9rem] leading-relaxed">{inst}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* ── B-Category Seats ─────────────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <section id="bcategory">
                  <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-foreground mb-2">
                    {data.bCategoryTitle}
                  </h2>
                  <p className="text-muted text-[0.9rem] mb-6">{copy('text30OfSeatsIn', '30% of seats in each branch are filled under Management Quota based on eligibility as per JNTU rules.')}</p>
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    {/* Eligibility */}
                    <div className="bg-white border border-border rounded-2xl p-4 md:p-6 shadow-card-soft">
                      <h3 className="font-sans font-extrabold text-foreground text-[1rem] mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />{copy('eligibilityCriteria', 'Eligibility Criteria')}</h3>
                      <ul className="space-y-3 text-muted text-[0.9rem] leading-relaxed">
                        {data.bCategoryEligibility.map((e, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="mt-1 w-5 h-5 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 font-bold text-[0.65rem]">{i + 1}</span>
                            {e}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How to apply + Download */}
                    <div className="bg-warm-light border border-border rounded-2xl p-4 md:p-6 shadow-card-soft">
                      <h3 className="font-sans font-extrabold text-foreground text-[1rem] mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />{copy('howToApply', 'How to Apply')}</h3>
                      <ul className="space-y-3 text-muted text-[0.9rem] leading-relaxed mb-5">
                        {data.bCategorySteps.map((s, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={data.bCategoryForm}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-white font-bold text-sm hover:bg-secondary-hover transition-colors shadow-[0_4px_12px_rgba(1,116,31,0.2)]"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                          <path d="M7 2v7M4 7l3 3 3-3M2 11h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>{copy('downloadBCategoryForm', 'Download B-Category Form')}</a>
                    </div>
                  </div>

                  {/* Admission helpline */}
                  <div className="mt-5 bg-white border border-border rounded-xl px-5 py-4 flex flex-wrap items-center gap-4 text-[0.88rem]">
                    <span className="font-mono text-[0.65rem] font-bold tracking-[0.18em] uppercase text-muted">{copy('admissionsHelpdesk', 'Admissions Helpdesk')}</span>
                    {data.phoneNumbers.map((phone, i) => (
                      <Fragment key={i}>
                        <a href={telLink(phone)} className="text-secondary font-semibold hover:underline">{phone}</a>
                        <span className="text-border">·</span>
                      </Fragment>
                    ))}
                    <a href={`mailto:${copy('admissionsMlrinstitutionsAcIn', 'admissions@mlrinstitutions.ac.in')}`} className="text-secondary font-semibold hover:underline">{copy('admissionsMlrinstitutionsAcIn', 'admissions@mlrinstitutions.ac.in')}</a>
                  </div>
                </section>
              </Reveal>

              {/* ── Contact strip ────────────────────────────────────────────── */}
              <Reveal preset="up" delay={0.1}>
                <div className="bg-green-hero rounded-2xl p-5 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
                  <div>
                    <h3 className="font-sans font-bold text-[1.1rem]">{copy('needHelpWithAdmissions', 'Need help with admissions?')}</h3>
                    <p className="text-white/75 text-[0.9rem] mt-1">{copy('ourAdmissionsTeamIs', 'Our admissions team is available Mon–Sat, 9 AM – 5 PM.')}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {data.phoneNumbers.map((phone, i) => (
                      <a
                        key={i}
                        href={telLink(phone)}
                        className={`shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold text-sm transition-colors ${
                          i === 0 ? 'bg-primary hover:bg-primary-hover shadow-primary-glow' : 'bg-white/10 border border-white/25 hover:bg-white/20'
                        }`}
                      >
                        {i === 0 && (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                            <path d="M14 10.67a1 1 0 01-.33.66l-1.34 1.34A1 1 0 0111.33 13C4.33 13 3 5.67 3 5.67a1 1 0 01.33-1L4.67 3.33A1 1 0 015.33 3l2 4a1 1 0 01-.27 1.27L6 9.33A6 6 0 006.67 10 6 6 0 009.33 10l1.07-1.07A1 1 0 0111.67 9l4 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
