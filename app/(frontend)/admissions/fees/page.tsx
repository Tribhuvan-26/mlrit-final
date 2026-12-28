
import PageHeader from '@/components/PageHeader';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { FEES } from '@/lib/content/pages/admissions-data';
import { ADMISSIONS_QUICK_NAV, sectionsOf } from '@/lib/content/pages/admissions-data-nav';
import { asText } from '@/lib/content/values';

const CARD_STYLES = [
  { color: 'border-secondary/30', headerBg: 'bg-green-50', badge: 'bg-green-50 border-green-200 text-secondary' },
  { color: 'border-primary/30', headerBg: 'bg-orange-50', badge: 'bg-orange-50 border-orange-200 text-primary' },
];

export default async function FeesPage() {
  const row = await getSection('admissions', 'fees').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('admissions/fees', FEES);
  const nav = await getPageData('admissions/quick-nav', ADMISSIONS_QUICK_NAV);
  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Fee Structure 2025–26"
        title="Transparent &"
        italic="competitive fees."
        dek="MLRIT offers quality education at accessible fee levels. Fee structure is approved by the Telangana Fee Regulation Committee (TSFRC) / APSCHE."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Fee Structure' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/fees" />

      <div className="bg-warm-light min-h-screen">
        <div className="lg:flex lg:gap-0 items-start">
          <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
            <div className="pt-12 pl-6">
              <SideQuickNav items={sectionsOf(nav, '/admissions/fees')} />
            </div>
          </aside>
          <div className="flex-1 min-w-0 py-10 md:py-14">
            <div className="w-full px-6 md:px-10 lg:px-12 flex flex-col gap-8 md:gap-12">

              {/* Programme fee tables */}
              <section id="fees" className="flex flex-col gap-8 md:gap-12">
                {d.feeCards.map((deg, i) => {
                  const style = CARD_STYLES[i % CARD_STYLES.length];
                  const rows = d.feeRows.filter((r) => r.degree === deg.degree);
                  return (
                  <Reveal key={i} preset="up" delay={i * 0.1}>
                    <div className={`bg-white rounded-2xl border-2 ${style.color} shadow-card-soft overflow-hidden`}>
                      {/* Card header */}
                      <div className={`${style.headerBg} px-4 py-4 md:px-6 md:py-5 flex flex-wrap items-center gap-4 border-b border-border`}>
                        <span className={`px-3.5 py-1.5 rounded-full border text-[0.68rem] font-mono font-bold tracking-widest uppercase ${style.badge}`}>
                          {deg.degree}
                        </span>
                        <div>
                          <span className="font-sans font-bold text-foreground text-[1.05rem]">{deg.title}</span>
                          <span className="ml-3 font-mono text-[0.78rem] text-muted">{deg.via}</span>
                        </div>
                      </div>

                      {/* Desktop table */}
                      <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left px-6 py-3 font-mono text-[0.7rem] uppercase tracking-widest text-muted font-bold w-[55%]">{copy('programme', 'Programme')}</th>
                              <th className="text-right px-6 py-3 font-mono text-[0.7rem] uppercase tracking-widest text-muted font-bold">{copy('tuitionFeeYear', 'Tuition Fee / Year')}</th>
                              <th className="text-right px-6 py-3 font-mono text-[0.7rem] uppercase tracking-widest text-muted font-bold">{copy('approxTotalYear', 'Approx. Total / Year')}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((p, j) => (
                              <tr key={j} className="border-b border-border last:border-0 hover:bg-warm-light/60 transition-colors">
                                <td className="px-6 py-4 font-sans text-foreground font-medium">{p.programme}</td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-foreground">{p.tuition}</td>
                                <td className="px-6 py-4 text-right font-mono text-muted">{p.total}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Mobile cards */}
                      <div className="md:hidden flex flex-col divide-y divide-border">
                        {rows.map((p, j) => (
                          <div key={j} className="p-5 flex flex-col gap-2">
                            <p className="font-sans font-medium text-foreground text-[0.95rem]">{p.programme}</p>
                            <div className="flex justify-between mt-1">
                              <span className="font-mono text-[0.75rem] text-muted">{copy('tuitionYear', 'Tuition / year')}</span>
                              <span className="font-mono font-bold text-foreground">{p.tuition}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-mono text-[0.75rem] text-muted">{copy('approxTotalYear2', 'Approx. total / year')}</span>
                              <span className="font-mono text-muted">{p.total}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                  );
                })}
              </section>

              {/* Other fees */}
              <section id="other" className="flex flex-col gap-8 md:gap-12">
                <Reveal preset="up" delay={0.15}>
                  <div className="bg-white rounded-2xl border border-border shadow-card-soft overflow-hidden">
                    <div className="px-4 py-4 md:px-6 md:py-5 border-b border-border">
                      <h3 className="font-sans font-bold text-[1.05rem] text-foreground">{copy('otherFeesCharges', 'Other Fees & Charges')}</h3>
                      <p className="text-muted text-[0.85rem] mt-1">{copy('theseAreInAddition', 'These are in addition to the annual tuition fee.')}</p>
                    </div>
                    <Stagger className="flex flex-col divide-y divide-border">
                      {d.otherFees.map((f, i) => (
                        <StaggerItem key={i}>
                          <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4 hover:bg-warm-light/60 transition-colors">
                            <span className="font-sans text-foreground text-[0.93rem]">{f.label}</span>
                            <span className="font-mono font-bold text-foreground text-[0.9rem]">{f.amount}</span>
                          </div>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  </div>
                </Reveal>

                {/* Note + Download */}
                <Reveal preset="up" delay={0.1}>
                  <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row gap-3 md:gap-5 items-start sm:items-center justify-between">
                    <div>
                      <p className="font-sans font-semibold text-foreground text-[0.95rem]">{copy('feeRevisionNote', 'Fee Revision Note')}</p>
                      <p className="text-muted text-[0.87rem] mt-1 max-w-xl">{copy('feeStructureIsSubject', 'Fee structure is subject to revision by the respective fee regulatory authority each academic year. Fees shown are for AY 2025–26. Management quota fees differ from convener quota and are available on request.')}</p>
                    </div>
                    <a
                      href={d.howToApplyLink}
                      className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-bold font-sans text-sm hover:bg-primary-hover transition-colors shadow-primary-glow whitespace-nowrap"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>{copy('howToApply', 'How to Apply')}</a>
                  </div>
                </Reveal>

                {/* Payment modes */}
                <Reveal preset="up" delay={0.1}>
                  <div className="bg-white border border-border rounded-2xl p-4 md:p-6 shadow-card-soft">
                    <h3 className="font-sans font-bold text-[1.02rem] text-foreground mb-4">{copy('acceptedPaymentModes', 'Accepted Payment Modes')}</h3>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {d.paymentModes.map((p, i) => (
                        <div key={i} className="bg-warm-light rounded-xl p-4">
                          <p className="font-sans font-semibold text-foreground text-[0.9rem]">{p.mode}</p>
                          <p className="text-muted text-[0.83rem] mt-1">{p.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </section>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
