'use client';


import { asText } from '@/lib/content/values';import { useMemo, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import type { SCHOLARSHIPS } from '@/lib/content/pages/admissions-data-guides';

type Data = typeof SCHOLARSHIPS;

const CARD_STYLES = [
  { color: 'border-secondary/30 bg-green-50/40', badgeColor: 'bg-green-50 border-green-200 text-secondary' },
  { color: 'border-primary/30 bg-orange-50/40', badgeColor: 'bg-orange-50 border-orange-200 text-primary' },
];

function ScholarshipCard({ s, style, data }: {
  s: Data['scholarships'][number]; style: (typeof CARD_STYLES)[number]; data: Data;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border-2 rounded-2xl overflow-hidden transition-all duration-300 ${style.color} ${open ? 'shadow-card-strong' : 'shadow-card-soft'}`}>
      {/* Header */}
      <button
        className="w-full flex items-start justify-between gap-4 p-4 md:p-6 text-left"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <div className="flex flex-col gap-2">
          <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[0.68rem] font-mono font-bold tracking-widest uppercase ${style.badgeColor} w-fit`}>
            {s.badge}
          </span>
          <h3 className="font-sans font-bold text-[1.12rem] text-foreground">{s.title}</h3>
          <p className="font-sans font-black text-secondary text-[1.05rem]">{s.amount}</p>
        </div>
        <span className={`shrink-0 mt-1 w-8 h-8 rounded-full flex items-center justify-center transition-all ${open ? 'bg-secondary text-white rotate-180' : 'bg-white border border-border text-muted'}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      {/* Expanded content */}
      <div
        style={{
          maxHeight: open ? '600px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.45s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div className="px-4 pb-5 md:px-6 md:pb-7 grid md:grid-cols-3 gap-3 md:gap-5 border-t border-border/50 pt-5">
          {[
            { heading: data.eligibilityHeading, text: s.eligibility  },
            { heading: data.benefitHeading, text: s.benefit      },
            { heading: data.howToApplyHeading, text: s.howToApply   },
          ].map((item, i) => (
            <div key={i}>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-secondary font-bold mb-2">{item.heading}</p>
              <p className="text-muted text-[0.9rem] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ScholarshipsPageView({ content, data }: { content: Record<string, unknown>; data: Data }) {
  const copy = (key: string, fallback: string) => asText(content[key], fallback);
  const navItems = useMemo(() => [{ id: 'scholarships', label: data.sideMenuLabel }], [data.sideMenuLabel]);
  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Financial Support"
        title="Scholarships &"
        italic="fee support."
        dek="MLRIT believes financial constraints should never stand between talent and opportunity. Explore our merit-based, sports and government-linked scholarship programmes."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Scholarships' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/scholarships" />

      <div className="bg-warm-light min-h-screen">
        <div className="lg:flex lg:gap-0 items-start">
          <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
            <div className="pt-12 pl-6">
              <SideQuickNav items={navItems} />
            </div>
          </aside>
          <div className="flex-1 min-w-0 py-10 md:py-14">
            <section id="scholarships">
              <div className="max-w-[960px] mx-auto px-6 md:px-12 lg:px-20">
                {/* Intro note */}
                <Reveal preset="up">
                  <div className="bg-white border border-border rounded-2xl p-4 md:p-6 shadow-card-soft mb-8 md:mb-12 flex gap-4 items-start">
                    <span className="shrink-0 w-9 h-9 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mt-0.5">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                        <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M9 8v5M9 6v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      </svg>
                    </span>
                    <div>
                      <p className="font-sans font-semibold text-foreground text-[0.95rem]">{copy('applicationsAreProcessedAt', 'Applications are processed at the time of admission')}</p>
                      <p className="text-muted text-[0.88rem] mt-1">{copy('allScholarshipAndFee', 'All scholarship and fee-reimbursement applications must be submitted during or within 30 days of admission. Late applications may not be considered. For queries, contact the accounts or student affairs office.')}</p>
                    </div>
                  </div>
                </Reveal>

                {/* Scholarship cards */}
                <div className="flex flex-col gap-3 md:gap-5">
                  {data.scholarships.map((s, i) => (
                    <Reveal key={i} preset="up" delay={i * 0.08}>
                      <ScholarshipCard s={s} style={CARD_STYLES[i % CARD_STYLES.length]} data={data} />
                    </Reveal>
                  ))}
                </div>

                {/* External schemes note */}
                <Reveal preset="up" delay={0.2}>
                  <div className="mt-8 md:mt-12 bg-green-hero rounded-2xl p-5 md:p-7 text-white">
                    <h3 className="font-sans font-bold text-[1.05rem] mb-3">{copy('governmentExternalSchemes', 'Government & External Schemes')}</h3>
                    <p className="text-white/80 text-[0.9rem] leading-relaxed mb-4">{copy('studentsMayAlsoBenefit', 'Students may also benefit from the following state and central government schemes: AP ePass / TS ePass fee reimbursement, Post-Matric Scholarship for SC/ST/OBC, EWS scholarships, and AICTE/UGC sponsored fellowships.')}</p>
                    <a
                      href={data.epassPortalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 border border-white/25 text-white font-semibold text-sm hover:bg-white/25 transition-colors"
                    >{copy('telanganaEpassPortal', 'Telangana ePass Portal ↗')}</a>
                  </div>
                </Reveal>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
