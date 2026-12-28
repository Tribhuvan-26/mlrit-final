'use client';


import { asText } from '@/lib/content/values';import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/motion/Reveal';
import AdmissionsQuickNav from '@/components/AdmissionsQuickNav';
import type { BY_DEGREE } from '@/lib/content/pages/admissions-data';

type Data = typeof BY_DEGREE;

function ProgrammeCard({
  abbreviation, name, seats, duration, description, link, seatsWord, exploreButton,
}: Data['programmes'][number] & Pick<Data, 'seatsWord' | 'exploreButton'>) {
  return (
    <div className="bg-white rounded-2xl border border-border shadow-card-soft p-4 md:p-6 flex flex-col gap-3 md:gap-4 hover:shadow-card-strong transition-shadow group">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-green-50 border border-green-200 text-secondary font-mono font-bold text-[0.7rem] tracking-widest uppercase shrink-0">
          {abbreviation}
        </span>
        <span className="font-mono text-[0.7rem] text-muted tracking-wide">{duration}</span>
      </div>
      <h3 className="font-sans font-bold text-[1.02rem] text-foreground leading-snug group-hover:text-secondary transition-colors">
        {name}
      </h3>
      <p className="text-muted text-[0.9rem] leading-relaxed flex-1">{description}</p>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
        <span className="font-mono text-[0.72rem] text-muted">{seats} {seatsWord}</span>
        <a
          href={link}
          className="inline-flex items-center gap-1.5 text-secondary font-sans font-semibold text-sm hover:gap-2.5 transition-all"
        >
          {exploreButton}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function ByDegreePageView({ content, data }: { content: Record<string, unknown>; data: Data }) {
  const copy = (key: string, fallback: string) => asText(content[key], fallback);
  const [activeTab, setActiveTab] = useState(data.programmes[0]?.degree);

  const tabs = [...new Set(data.programmes.map(p => p.degree))];
  const programmes = data.programmes.filter(p => p.degree === activeTab);

  return (
    <>
      <PageHeader
        variant="green"
        eyebrow="Programmes"
        title="Find your"
        italic="perfect programme."
        dek="From core engineering to next-gen specialisations, MLRIT offers 15 programmes designed for the jobs of tomorrow."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Programmes by Degree' },
        ]}
      />
      <AdmissionsQuickNav active="/admissions/by-degree" />

      <section className="bg-warm-light min-h-screen py-10 md:py-14">
        <div className="w-full px-6 md:px-10 lg:px-12">
          {/* Tabs */}
          <div className="flex gap-2 p-1.5 bg-white border border-border rounded-2xl shadow-card-soft w-fit mb-6 md:mb-12">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 md:px-6 rounded-xl font-sans font-semibold text-sm transition-all ${
                  activeTab === tab
                    ? 'bg-secondary text-white shadow-secondary-glow'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {tab}
                <span className={`ml-2 text-[0.7rem] font-mono ${activeTab === tab ? 'text-white/70' : 'text-subtle'}`}>
                  {data.programmes.filter(p => p.degree === tab).length}
                </span>
              </button>
            ))}
          </div>

          {/* Programme grid */}
          <div
            key={activeTab}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 transition-opacity duration-300 animate-fade-in"
            style={{ animation: 'tabFadeIn 0.3s ease forwards' }}
          >
            {programmes.map((p, i) => (
              <Reveal key={i} preset="up" delay={0.05}>
                <ProgrammeCard {...p} seatsWord={data.seatsWord} exploreButton={data.exploreButton} />
              </Reveal>
            ))}
          </div>

          {/* Inline keyframe for tab switch animation */}
          <style>{`
            @keyframes tabFadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>

          {/* Admission criteria note */}
          <Reveal preset="up" delay={0.2}>
            <div className="mt-8 md:mt-16 bg-white border border-border rounded-2xl p-5 md:p-8 shadow-card-soft">
              <h3 className="font-sans font-bold text-[1.08rem] text-foreground mb-4">{copy('admissionCriteria', 'Admission Criteria')}</h3>
              <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                {data.criteria.map((item, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <span className="font-mono text-[0.7rem] tracking-widest uppercase text-secondary font-bold">{item.degree}</span>
                    <p className="text-foreground font-semibold text-sm">{item.exam}</p>
                    <p className="text-muted text-[0.87rem]">{item.qualification}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
