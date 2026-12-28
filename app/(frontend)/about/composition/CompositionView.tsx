import React from 'react';
import Reveal from '@/components/motion/Reveal';

/**
 * Composition — Deans, Associate Deans and HoDs (About).
 *
 * Source: Circular MLRIT/PRN-OFFICE/GEN/CY26/266 (25-11-2026, Deans and
 * Associate Deans by wing) and Circular …/CY2/285 (18-12-2026, Dean – Academics).
 * Designations follow the circulars, not the faculty profiles, which can lag.
 * Photos are the people's faculty-profile portraits (most carry a thin white
 * frame, cropped here by a slight zoom); a person with no profile
 * gets an initials tile instead of a stranger's or a blank photo.
 */

type Person = {
  /** Wing the person heads / assists. */
  wing: string;
  name: string;
  /** e.g. "Professor, Dept. of CSIT" */
  designation: string;
  img?: string;
  /** Source photo has no baked-in white frame, so don't zoom to crop one. */
  flush?: boolean;
};

const DEANS: Person[] = [
  { wing: 'Academics', name: 'Dr. D. B. K. Kamesh', designation: 'Professor, Dept. of CSIT', img: '/faculty-new/cse/cse-dbk-kamesh.jpg' },
  { wing: 'IQAC', name: 'Dr. Vivek Anand', designation: 'Assoc. Prof., Dept. of AERO', img: '/faculty-new/aeronautical/aeronautical-a-vivek-anand.jpg' },
  { wing: 'Teaching & Learning Centre', name: 'Dr. P. Subhashini', designation: 'Professor, Dept. of CSDS', img: '/faculty-new/cse-ds/cse-ds-p-subhashini.jpg' },
  { wing: 'Information & Communications Technology', name: 'Dr. K. Sai Prasad', designation: 'Assoc. Prof., Dept. of AIML', img: '/faculty-new/aiml/aiml-kashi-sai-prasad.jpg' },
  { wing: 'Admissions', name: 'Dr. Ch. Achi Reddy', designation: 'Professor, Dept. of H&S', img: '/faculty-new/hs/hs-ch-achi-reddy.jpg' },
  // No faculty profile / photo on the site yet.
  { wing: 'Research & Development', name: 'Dr. T. Arun Kumar', designation: 'Professor, Dept. of H&S' },
  { wing: 'Innovation & Entrepreneurship', name: 'Dr. Ajmeera Kiran', designation: 'Assoc. Prof., Dept. of CSE', img: '/faculty-new/cse/cse-ajmeera-kiran.jpg' },
  { wing: 'Human Resources', name: 'Dr. P. Pramod Kumar', designation: 'Assoc. Prof., Dept. of MECH', img: '/faculty-new/mechanical/mechanical-p-pramod-kumar.jpg', flush: true },
];

// IQAC has no Associate Dean.
const ASSOCIATE_DEANS: Person[] = [
  { wing: 'Teaching & Learning Centre', name: 'Mr. Arif Ahammed', designation: 'Asst. Prof., Dept. of S&H', img: '/faculty-new/hs/hs-arif-ahammed.jpg' },
  { wing: 'Information & Communications Technology', name: 'Dr. B. Murali Krishna', designation: 'Assoc. Prof., Dept. of CSE', img: '/faculty-new/cse/cse-boligarla-muralikrishna.jpg' },
  { wing: 'Admissions', name: 'Prof. C. Ashok Kumar', designation: 'Assoc. Prof., Dept. of EEE', img: '/faculty-new/eee/eee-c-ashok-kumar.jpg' },
  { wing: 'Research & Development', name: 'Dr. D. Jyothi', designation: 'Assoc. Prof., Dept. of CSE-DS', img: '/faculty-new/cse-ds/cse-ds-d-jyothi.jpg' },
  { wing: 'Innovation & Entrepreneurship', name: 'Dr. K. Pushpa Rani', designation: 'Assoc. Prof., Dept. of CSE', img: '/faculty-new/cse/cse-dr-k-pushpa-rani.jpg' },
  { wing: 'Human Resources', name: 'Dr. G. Aruna', designation: 'Assoc. Prof., Dept. of MBA', img: '/faculty-new/mba/mba-dr-aruna-gudimetla.jpg' },
];

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
};

/** "Dr. T. Arun Kumar" -> "TA" (skips titles and single-letter initials' dots). */
const initials = (name: string) =>
  name
    .replace(/\b(Dr|Mr|Mrs|Ms|Prof)\b\.?/gi, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join('');

// Fixed-width flex items (not grid) so a short last row stays centred.
const CARD_W = 'w-[calc(50%-0.625rem)] md:w-[calc(33.333%-0.84rem)] lg:w-[calc(25%-0.95rem)]';

function PersonCard({ p, delay = 0 }: { p: Person; delay?: number }) {
  return (
    <Reveal preset="up" delay={delay} className={CARD_W}>
      <article className="group h-full rounded-2xl border border-border bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_12px_32px_rgba(1,116,31,0.12)]">
        <div className="relative aspect-square overflow-hidden bg-warm-light">
          {p.img ? (
            <img
              src={p.img}
              alt={`Portrait of ${p.name}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out ${
                p.flush ? 'group-hover:scale-105' : 'origin-[50%_46%] scale-[1.07] group-hover:scale-[1.12]'
              }`}
            />
          ) : (
            <div
              aria-label={`${p.name} (photo not available)`}
              role="img"
              className="absolute inset-0 grid place-items-center bg-gradient-to-br from-secondary to-[#015416] text-white"
            >
              <span className="font-sans font-black text-[clamp(2rem,5vw,3.2rem)] tracking-wide opacity-90">{initials(p.name)}</span>
            </div>
          )}
        </div>
        <div className="p-3 md:p-3.5">
          <span className="block font-mono text-[0.58rem] font-bold tracking-[0.16em] uppercase text-secondary leading-snug">{p.wing}</span>
          <h4 className="mt-1.5 font-sans font-extrabold text-foreground text-[0.92rem] md:text-[0.98rem] leading-snug tracking-tight">{p.name}</h4>
          <p className="mt-1 text-muted text-[0.76rem] md:text-[0.8rem] leading-snug">{p.designation}</p>
        </div>
      </article>
    </Reveal>
  );
}

function Group({ title, people }: { title: string; people: Person[] }) {
  return (
    <div className="mx-auto mt-10 md:mt-14 first:mt-8 max-w-[960px]">
      <div className="mb-5 md:mb-7 flex items-center gap-4">
        <h3 className="font-sans font-extrabold text-foreground text-[1.15rem] md:text-[1.35rem] tracking-tight">{title}</h3>
        <span aria-hidden className="h-px flex-1 border-t border-dashed border-border" />
      </div>
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-5 md:gap-y-7">
        {people.map((p, i) => (
          <PersonCard key={`${p.wing}-${p.name}`} p={p} delay={(i % 4) * 0.05} />
        ))}
      </div>
    </div>
  );
}

export type HodEntry = { dept: string; name: string; designation: string; img?: string };

const toPeople = (list: HodEntry[]): Person[] =>
  list.map((h) => ({ wing: h.dept, name: h.name, designation: h.designation, img: h.img }));

export default function CompositionView({ executive, incharge }: { executive: HodEntry[]; incharge: HodEntry[] }) {
  return (
    <section id="composition" className="bg-white py-10 md:py-20">
      <div className="w-full px-6 md:px-10 lg:px-12">
        <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">Administration</span>
        <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">
          Deans, Associate Deans{' '}
          <span className="font-display italic font-medium" style={gradientText}>&amp; HoDs.</span>
        </h2>
        <p className="mt-3 text-muted text-[0.9rem] md:text-[1rem] leading-relaxed max-w-[640px]">
          Deans and Associate Deans lead the institution&apos;s academic and administrative wings; Heads of Department lead each academic department.
        </p>

        <div id="deans"><Group title="Deans" people={DEANS} /></div>
        <div id="associate-deans"><Group title="Associate Deans" people={ASSOCIATE_DEANS} /></div>
        <div id="executive-hods"><Group title="Executive Heads of Department" people={toPeople(executive)} /></div>
        <div id="incharge-hods"><Group title="In-charge Heads of Department" people={toPeople(incharge)} /></div>
      </div>
    </section>
  );
}
