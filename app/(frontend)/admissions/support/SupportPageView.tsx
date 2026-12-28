'use client';


import { asText } from '@/lib/content/values';
import { useState, useMemo } from 'react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/motion/Reveal';
import MapEmbed from '@/components/MapEmbed';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import type { SUPPORT } from '@/lib/content/pages/admissions-data-guides';

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-yellow-100 text-foreground rounded px-0.5">{part}</mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function SupportPageView({ content, data }: { content: Record<string, unknown>; data: typeof SUPPORT }) {
  const copy = (key: string, fallback: string) => asText(content[key], fallback);
  const [query, setQuery]   = useState('');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const faqs = data.faqs.map((f, id) => ({ ...f, id }));
    if (!q) return faqs;
    return faqs.filter(
      f =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.searchWords.some(t => t.toLowerCase().includes(q)),
    );
  }, [query, data.faqs]);

  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Admissions Support"
        title="We're here"
        italic="to help."
        dek="Find answers to the most common admissions questions, or reach out to our team directly."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Support & FAQs' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/support" />

      <section className="bg-warm-light min-h-screen py-10 md:py-14">
        <div className="max-w-[960px] mx-auto px-6 md:px-12 lg:px-20">

          {/* Search bar */}
          <Reveal preset="up">
            <div className="mb-6 md:mb-10 relative">
              <label htmlFor="faq-search" className="sr-only">{copy('searchFaqs', 'Search FAQs')}</label>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.6"/>
                  <path d="M12 12l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </span>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={e => { setQuery(e.target.value); setOpenId(null); }}
                placeholder={copy('searchQuestionsEG', 'Search questions — e.g. \'hostel\', \'fee\', \'documents\'…')}
                className="w-full pl-11 pr-5 py-3.5 rounded-2xl border border-border bg-white shadow-card-soft font-sans text-[0.95rem] text-foreground placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition"
              />
              {query && (
                <button
                  onClick={() => { setQuery(''); setOpenId(null); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition"
                  aria-label="Clear search"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>
          </Reveal>

          {/* Results count */}
          {query && (
            <p className="text-muted text-[0.85rem] font-mono mb-5">
              {filtered.length} {filtered.length === 1 ? data.resultWord : data.resultsWord} &ldquo;{query}&rdquo;
            </p>
          )}

          {/* FAQ accordion */}
          <div className="flex flex-col gap-3 mb-8 md:mb-16">
            {filtered.length === 0 ? (
              <div className="bg-white border border-border rounded-2xl p-6 md:p-10 text-center shadow-card-soft">
                <p className="text-muted">{data.noResultsText} &ldquo;<strong className="text-foreground">{query}</strong>&rdquo;. {data.noResultsHint}</p>
              </div>
            ) : (
              filtered.map((faq, i) => {
                const isOpen = openId === faq.id;
                return (
                  <Reveal key={faq.id} preset="up" delay={Math.min(i * 0.05, 0.3)}>
                    <div className={`border rounded-2xl overflow-hidden transition-colors ${isOpen ? 'border-secondary/40 bg-green-50/50' : 'border-border bg-white'}`}>
                      <button
                        className="w-full flex items-start justify-between gap-4 px-4 py-3 md:px-6 md:py-4 text-left"
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                      >
                        <span className={`font-sans font-semibold text-[0.97rem] transition-colors ${isOpen ? 'text-secondary' : 'text-foreground'}`}>
                          <HighlightText text={faq.question} query={query} />
                        </span>
                        <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all mt-0.5 ${isOpen ? 'bg-secondary text-white rotate-180' : 'bg-border text-muted'}`}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      </button>
                      <div
                        style={{
                          maxHeight: isOpen ? '600px' : '0',
                          overflow: 'hidden',
                          transition: 'max-height 0.4s cubic-bezier(0.16,1,0.3,1)',
                        }}
                      >
                        <p className="px-4 pb-4 md:px-6 md:pb-5 text-muted text-[0.92rem] leading-relaxed">
                          <HighlightText text={faq.answer} query={query} />
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })
            )}
          </div>

          {/* Key contacts table */}
          <Reveal preset="up">
            <div>
              <h2 className="font-sans font-black tracking-tighter-2 text-[1.15rem] md:text-[1.4rem] text-foreground mb-5">{copy('keyContacts', 'Key Contacts')}</h2>
              {/* Desktop / tablet: full table. Emails and designations stay visible
                  at every breakpoint, so the table never hides a contact detail. */}
              <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-white shadow-card-soft">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[0.88rem]">
                    <caption className="sr-only">MLRIT heads and key contacts with phone numbers and email addresses</caption>
                    <thead className="bg-warm-light border-b border-border">
                      <tr>
                        <th scope="col" className="w-14 px-4 py-3 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">{data.serialNumberHeading}</th>
                        <th scope="col" className="px-5 py-3 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">{copy('name', 'Name')}</th>
                        <th scope="col" className="px-5 py-3 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">{copy('designation', 'Designation')}</th>
                        <th scope="col" className="px-5 py-3 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">{copy('contact', 'Contact No')}</th>
                        <th scope="col" className="px-5 py-3 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-muted">{copy('email', 'Email ID')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.contacts.map((c, i) => (
                        <tr key={i} className={`border-t border-border ${i % 2 === 0 ? '' : 'bg-warm-light/20'}`}>
                          <td className="px-4 py-3 font-mono text-[0.78rem] text-muted">{i + 1}</td>
                          <td className="px-5 py-3 font-sans font-semibold text-foreground">{c.name}</td>
                          <td className="px-5 py-3 text-muted">{c.designation}</td>
                          <td className="px-5 py-3 whitespace-nowrap">
                            <a
                              href={`tel:+91${c.phone}`}
                              aria-label={`Call ${c.name} at +91 ${c.phone}`}
                              className="font-mono text-secondary hover:underline text-[0.85rem] whitespace-nowrap"
                            >
                              {c.phone}
                            </a>
                          </td>
                          <td className="px-5 py-3">
                            {c.email ? (
                              <a
                                href={`mailto:${c.email}`}
                                aria-label={`Email ${c.name} at ${c.email}`}
                                className="text-muted hover:text-primary transition-colors text-[0.8rem] break-all"
                              >
                                {c.email}
                              </a>
                            ) : (
                              <span className="text-subtle italic text-[0.8rem]">{data.noEmailText}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile: stacked cards keep every field readable without a
                  horizontally scrolling five-column table. */}
              <ul className="md:hidden space-y-3">
                {data.contacts.map((c, i) => (
                  <li key={i} className="rounded-2xl border border-border bg-white shadow-card-soft p-4">
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-warm-light border border-border font-mono text-[0.7rem] text-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-sans font-semibold text-foreground text-[0.95rem] leading-snug">{c.name}</p>
                        <p className="text-muted text-[0.82rem] mt-0.5">{c.designation}</p>
                        <div className="mt-3 flex flex-col gap-2">
                          <a
                            href={`tel:+91${c.phone}`}
                            aria-label={`Call ${c.name} at +91 ${c.phone}`}
                            className="inline-flex items-center gap-2 text-secondary font-mono font-semibold text-[0.85rem] hover:underline break-all"
                          >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="flex-shrink-0">
                              <path d="M12 9.17a.7.7 0 01-.23.46l-.94.94a.7.7 0 01-.55.19C4.61 10.76 3.28 4.67 3.28 4.67a.7.7 0 01.23-.7l.94-.94a.7.7 0 01.47-.19l1.75 3.5a.7.7 0 01-.19.89l-.56.56a4.2 4.2 0 00.35.35 4.2 4.2 0 00.35.35l.56-.56a.7.7 0 01.89-.19l3.5 1.75z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            {c.phone}
                          </a>
                          {c.email ? (
                            <a
                              href={`mailto:${c.email}`}
                              aria-label={`Email ${c.name} at ${c.email}`}
                              className="inline-flex items-start gap-2 text-secondary text-[0.82rem] hover:underline break-all"
                            >
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="flex-shrink-0 mt-[2px]">
                                <rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                                <path d="M1 5l6 3.5L13 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                              </svg>
                              <span className="break-all">{c.email}</span>
                            </a>
                          ) : (
                            <span className="text-subtle italic text-[0.82rem]">{data.noEmailTextMobile}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>


          {/* Address + Map */}
          <div className="mt-8 md:mt-14" />
          <Reveal preset="up">
            <div className="grid md:grid-cols-2 gap-5 md:gap-8 items-start">
              <div>
                <h2 className="font-sans font-black tracking-tighter-2 text-[1.15rem] md:text-[1.4rem] text-foreground mb-2">{copy('reachUs', 'Reach Us')}</h2>
                <p className="text-muted text-[0.9rem] mb-5">{data.reachUsText}</p>
                <div className="bg-white border border-border rounded-2xl p-5 md:p-7 shadow-card-soft space-y-5">
                  <div>
                    <p className="font-mono text-[0.65rem] font-bold tracking-[0.18em] uppercase text-muted mb-1">{copy('officialAddress', 'Official Address')}</p>
                    <p className="text-foreground leading-relaxed">{copy('dundigalVSurveyNo', 'Dundigal V, Survey No. 444, Dundigal,')}<br />{copy('gandiMaisammaMedchalMalkajgiri', 'Gandi Maisamma, Medchal Malkajgiri,')}<br />{copy('telangana500043', 'Telangana – 500 043')}</p>
                  </div>
                  <div className="h-px bg-border" />
                  <div>
                    <p className="font-mono text-[0.65rem] font-bold tracking-[0.18em] uppercase text-muted mb-2">{copy('generalEnquiries', 'General Enquiries')}</p>
                    <div className="space-y-1.5">
                      {data.enquiryPhones.map((phone, i) => (
                        <a key={i} href={phone.link} className="flex items-center gap-2 text-secondary font-semibold text-[0.93rem] hover:underline">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M12 9.17a.7.7 0 01-.23.46l-.94.94a.7.7 0 01-.55.19C4.61 10.76 3.28 4.67 3.28 4.67a.7.7 0 01.23-.7l.94-.94a.7.7 0 01.47-.19l1.75 3.5a.7.7 0 01-.19.89l-.56.56a4.2 4.2 0 00.35.35 4.2 4.2 0 00.35.35l.56-.56a.7.7 0 01.89-.19l3.5 1.75z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          {phone.label}
                        </a>
                      ))}
                      <a href={`mailto:${copy('infoMlrinstitutionsAcIn', 'info@mlrinstitutions.ac.in')}`} className="flex items-center gap-2 text-secondary font-semibold text-[0.93rem] hover:underline">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden><rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2"/><path d="M1 5l6 3.5L13 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>{copy('infoMlrinstitutionsAcIn', 'info@mlrinstitutions.ac.in')}</a>
                    </div>
                  </div>
                  <div className="h-px bg-border" />
                  <div>
                    <p className="font-mono text-[0.65rem] font-bold tracking-[0.18em] uppercase text-muted mb-1">{copy('eapcetCode', 'EAPCET Code')}</p>
                    <p className="font-sans font-black text-foreground text-[1.2rem] tracking-tight">{data.eapcetCodeValue}</p>
                  </div>
                </div>
              </div>
              <MapEmbed className="h-[400px]" />
            </div>
          </Reveal>

          <div className="mt-8 md:mt-14" />
          {/* Still have questions */}
          <Reveal preset="up">
            <div className="bg-green-hero rounded-2xl overflow-hidden">
              <div className="px-5 pt-6 pb-2 md:px-8 md:pt-8">
                <h2 className="font-sans font-black tracking-tighter-2 text-[1.2rem] md:text-[1.5rem] text-white">{copy('stillHaveQuestions', 'Still have questions?')}</h2>
                <p className="text-white/75 text-[0.93rem] mt-2 mb-8">{copy('ourAdmissionsTeamIs', 'Our admissions team is available Monday to Saturday, 9 AM – 5 PM.')}</p>
              </div>
              <div className="grid md:grid-cols-3 gap-px bg-white/10">
                {data.helpCards.map((c, i) => (
                  <a key={i} href={c.link}
                    className="flex flex-col gap-2 px-5 py-5 md:px-8 md:py-7 bg-green-hero hover:bg-white/5 transition-colors group"
                  >
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/60">{c.label}</span>
                    <span className="font-sans font-bold text-white text-[0.95rem] leading-snug">{c.value}</span>
                    <span className="text-white/55 text-[0.8rem]">{c.sub}</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

        </div>
      </section>
    </>
  );
}
