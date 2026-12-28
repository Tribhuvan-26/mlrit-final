import type { Metadata } from 'next';
import ExaminationsHero from '@/components/ExaminationsHero';
import ExaminationsQuickNav from '@/components/ExaminationsQuickNav';
import Reveal from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import { getSection } from '@/lib/content/client';
import { asText } from '@/lib/content/values';
import { getPageData } from '@/lib/content/page-data';
import { FEE_RESULTS } from '@/lib/content/pages/examinations-data';

export const metadata: Metadata = {
  title: 'Exam Fee & Results — Examinations — MLRIT',
  description: 'Pay examination fees and access results on the MLRIT Examinations Portal.',
};

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default async function FeeResultsPage() {
  const row = await getSection('examinations', 'fee-results').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('examinations/fee-results', FEE_RESULTS);
  return (
    <>
      <ExaminationsHero
        title="Exam Fee &"
        italic="Results."
        dek="Pay your examination fee and access semester results — both managed through the MLRIT Examinations Portal."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Examinations', href: '/examinations/coe' },
          { label: 'Exam Fee & Results' },
        ]}
      />
      <ExaminationsQuickNav active="/examinations/fee-results" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'fee-results', label: d.sideLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      {/* Exam Portal CTA */}
      <section id="fee-results" className="bg-ink text-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
          <div className="flex-1">
            <span className="font-mono text-[0.68rem] font-bold tracking-[0.2em] uppercase text-white/50 mb-2 inline-block">{copy('mlritExaminationsPortal', 'MLRIT Examinations Portal')}</span>
            <h2 className="font-sans font-black tracking-tighter text-white text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.1]">{copy('feePaymentAndResults', 'Fee payment and results')}<br />{copy('areOnTheExam', 'are on the Exam Portal.')}</h2>
            <p className="mt-3 text-white/60 text-[0.9rem] leading-relaxed max-w-[500px]">{copy('theMlritExaminationsPortal', 'The MLRIT Examinations Portal is the single destination for paying examination fees, accessing results and downloading hall tickets.')}</p>
          </div>
          <div className="shrink-0">
            <a
              href={d.portalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-primary text-white font-semibold text-[0.93rem] hover:bg-primary/90 transition-colors"
            >{copy('openExamPortal', 'Open Exam Portal ↗')}</a>
          </div>
        </div>
      </section>

      {/* Fee payment steps */}
      <section className="bg-white py-8 md:py-14">
        <div className="w-full px-4 md:px-10 lg:px-12">
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('howToPay', 'How to Pay')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.06]">
              {d.stepsLead}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('fourSteps', 'four steps.')}</span>
            </h2>
          </Reveal>

          <div className="mt-6 md:mt-10 grid md:grid-cols-2 gap-3 md:gap-5">
            {d.steps.map((s, i) => (
              <Reveal key={i} preset="up" delay={i * 0.07}>
                <div className="rounded-2xl border border-border bg-white p-4 md:p-7 h-full">
                  <span className="font-mono font-bold text-primary text-[0.72rem] tracking-[0.2em] uppercase">{s.number}</span>
                  <h3 className="mt-2 font-sans font-extrabold text-foreground text-[1rem]">{s.title}</h3>
                  <p className="mt-2 text-muted text-[0.88rem] leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-warm-light py-10 md:py-20 border-t border-border">
        <div className="w-full px-4 md:px-10 lg:px-12">
          <Reveal>
            <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('results2', 'Results')}</span>
            <h2 className="mt-3 font-sans font-black tracking-tighter text-foreground text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.06]">
              {d.resultsLead}{' '}
              <span className="font-display italic font-medium" style={gradientText}>{copy('results', 'results.')}</span>
            </h2>
            <p className="mt-4 text-muted text-[0.93rem] max-w-[600px] leading-relaxed">{copy('semesterResultsArePublished', 'Semester results are published on the MLRIT Exam Portal within the timelines specified in the academic calendar. Log in with your student credentials to view and download your grade sheet.')}</p>
          </Reveal>

          <Reveal preset="up" delay={0.1}>
            <div className="mt-5 md:mt-8 flex flex-wrap gap-3">
              <a
                href={d.resultsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-secondary text-white font-semibold text-sm hover:bg-secondary/90 transition-colors"
              >{copy('viewResultsOnPortal', 'View Results on Portal ↗')}</a>
              <a
                href={d.contactLink}
                className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-border text-foreground font-semibold text-sm hover:border-secondary transition-colors"
              >{copy('contactCoeForResult', 'Contact COE for Result Queries →')}</a>
            </div>
          </Reveal>
        </div>
      </section>

        </div>
      </div>
    </>
  );
}
