import React from 'react';
import Reveal from '@/components/motion/Reveal';
import type { COMPOSITION } from '@/lib/content/pages/about-data';

/**
 * Composition — Deans, Associate Deans and HoDs (About).
 *
 * Most portraits carry a thin white frame, cropped here by a slight zoom; a
 * person without a photo gets an initials tile instead of a blank one.
 */

type Person = (typeof COMPOSITION)['people'][number];

/** Anchors of the original groups; a group added in the admin gets one from its name. */
const ANCHORS: Record<string, string> = {
  'Executive Heads of Department': 'executive-hods',
  'In-charge Heads of Department': 'incharge-hods',
};
const anchor = (group: string) => ANCHORS[group] ?? group.toLowerCase().replace(/[^a-z0-9]+/g, '-');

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
          {p.photo ? (
            <img
              src={p.photo}
              alt={`Portrait of ${p.name}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out ${
                p.borderless ? 'group-hover:scale-105' : 'origin-[50%_46%] scale-[1.07] group-hover:scale-[1.12]'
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
          <span className="block font-mono text-[0.58rem] font-bold tracking-[0.16em] uppercase text-secondary leading-snug">{p.department}</span>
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
          <PersonCard key={i} p={p} delay={(i % 4) * 0.05} />
        ))}
      </div>
    </div>
  );
}

export default function CompositionView({ d }: { d: typeof COMPOSITION }) {
  const groups = [...new Set(d.people.map((p) => p.group))];
  return (
    <section id="composition" className="bg-white py-10 md:py-20">
      <div className="w-full px-6 md:px-10 lg:px-12">
        <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{d.eyebrow}</span>
        <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">
          {d.titleLead}{' '}
          <span className="font-display italic font-medium" style={gradientText}>{d.titleAccent}</span>
        </h2>
        <p className="mt-3 text-muted text-[0.9rem] md:text-[1rem] leading-relaxed max-w-[640px]">
          {d.intro}
        </p>

        {groups.map((group) => (
          <div key={group} id={anchor(group)}>
            <Group title={group} people={d.people.filter((p) => p.group === group)} />
          </div>
        ))}
      </div>
    </section>
  );
}
