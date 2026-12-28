import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/motion/Reveal';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { POLICIES } from '@/lib/content/pages/admissions-data-guides';
import { asText } from '@/lib/content/values';

// ── Policy sections ────────────────────────────────────────────────────────

export default async function PoliciesPage() {
  const row = await getSection('admissions', 'policies').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('admissions/policies', POLICIES);

  const sections = [
    {
      id: 'criteria',
      title: d.criteriaTitle,
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M11 2L2 7v8l9 5 9-5V7l-9-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
          <path d="M7 11l3 3 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      content: (
        <div className="space-y-4 text-muted text-[0.93rem] leading-relaxed">
          <p>
            {d.criteriaText}
          </p>
          <ul className="space-y-2 pl-4">
            {d.criteriaPoints.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p>{copy('mlritDoesNotDiscriminate', 'MLRIT does not discriminate on the basis of gender, religion, caste, race or place of birth. All eligible candidates who have secured a valid rank are welcome to seek admission.')}</p>
        </div>
      ),
    },
    {
      id: 'reservation',
      title: d.reservationTitle,
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M7 11h8M11 7v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ),
      content: (
        <div className="space-y-4 text-muted text-[0.93rem] leading-relaxed">
          <p>
            {d.reservationText}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
              <thead className="bg-green-50">
                <tr>
                  <th className="text-left px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-widest text-secondary">{copy('category', 'Category')}</th>
                  <th className="text-right px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-widest text-secondary">{copy('convenerQuota', 'Convener Quota')}</th>
                  <th className="text-right px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-widest text-secondary">{copy('managementQuota', 'Management Quota')}</th>
                </tr>
              </thead>
              <tbody>
                {d.reservationRows.map((row, i) => (
                  <tr key={i} className="border-t border-border hover:bg-warm-light/40 transition-colors">
                    <td className="px-4 py-3">{row.category}</td>
                    <td className="px-4 py-3 text-right font-mono text-foreground">{row.convener}</td>
                    <td className="px-4 py-3 text-right font-mono text-foreground">{row.management}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[0.85rem]">{copy('reservationPercentagesAreIndicative', 'Reservation percentages are indicative and subject to state government notifications for the respective academic year. Inter-se merit within each category is the basis for seat allotment.')}</p>
        </div>
      ),
    },
    {
      id: 'conduct',
      title: d.conductTitle,
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <rect x="3" y="3" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M7 11l3 3 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      content: (
        <div className="space-y-4 text-muted text-[0.93rem] leading-relaxed">
          <p>{copy('studentsAdmittedToMlrit', 'Students admitted to MLRIT are expected to abide by the rules and regulations of the institution. Violation of the code of conduct may result in disciplinary action up to and including expulsion.')}</p>
          <ul className="space-y-2 pl-4">
            {d.conductPoints.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'antiragging',
      title: d.raggingTitle,
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M11 3L3 7v7a9 9 0 008 9 9 9 0 008-9V7l-8-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
          <path d="M8 11l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      content: (
        <div className="space-y-4 text-muted text-[0.93rem] leading-relaxed">
          <p className="font-semibold text-foreground">
            {d.raggingText}
          </p>
          <ul className="space-y-2 pl-4">
            {d.raggingPoints.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-[0.88rem]">
            <strong className="text-primary">{copy('ugcHelpline', 'UGC Helpline:')}</strong> {d.ugcHelplineNumber} &nbsp;|&nbsp;
            <strong className="text-primary">{copy('mlritHelpline', 'MLRIT Helpline:')}</strong> {d.mlritHelplineNumber}
          </div>
        </div>
      ),
    },
    {
      id: 'grievance',
      title: d.grievanceTitle,
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
          <path d="M4 4h14a2 2 0 012 2v8a2 2 0 01-2 2H8l-5 3V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        </svg>
      ),
      content: (
        <div className="space-y-4 text-muted text-[0.93rem] leading-relaxed">
          <p>{copy('mlritHasAMulti', 'MLRIT has a multi-tier grievance redressal mechanism to ensure all student concerns are addressed fairly and promptly.')}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {d.grievanceLevels.map((t, i) => (
              <div key={i} className="bg-warm-light rounded-xl p-4 border border-border">
                <p className="font-sans font-semibold text-foreground text-[0.88rem]">{t.title}</p>
                <p className="text-[0.83rem] mt-1">{t.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-[0.85rem]">{copy('writtenGrievancesMayAlso', 'Written grievances may also be submitted via email to')}<a href={`mailto:${copy('grievanceMlritAcIn', 'grievance@mlrit.ac.in')}`} className="text-secondary underline underline-offset-2">{copy('grievanceMlritAcIn', 'grievance@mlrit.ac.in')}</a>{copy('orDroppedInThe', 'or dropped in the grievance box at the administrative office.')}</p>
        </div>
      ),
    },
  ];
  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Policies"
        title="Institutional policies &"
        italic="student rights."
        dek="Transparency and fairness define MLRIT's institutional framework. Our policies are aligned with UGC, AICTE and state regulatory guidelines."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Policies' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/policies" />

      <section className="bg-warm-light min-h-screen py-10 md:py-14">
        <div className="max-w-[960px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col gap-6 md:gap-10">
          {sections.map((policy, i) => (
            <Reveal key={policy.id} preset="up" delay={i * 0.07}>
              <div className="bg-white rounded-2xl border border-border shadow-card-soft overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-4 md:px-7 md:py-5 border-b border-border bg-green-50/50">
                  <span className="text-secondary">{policy.icon}</span>
                  <h2 className="font-sans font-bold text-[1.08rem] text-foreground">{policy.title}</h2>
                </div>
                <div className="px-5 py-4 md:px-7 md:py-6">
                  {policy.content}
                </div>
              </div>
            </Reveal>
          ))}

          {/* Disclaimer */}
          <Reveal preset="up" delay={0.1}>
            <p className="text-center text-muted text-[0.82rem] font-mono leading-relaxed">{copy('policiesAreSubjectTo', 'Policies are subject to revision as per regulatory directives. This page was last updated June 2025. For the most current version, contact the MLRIT administrative office.')}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
