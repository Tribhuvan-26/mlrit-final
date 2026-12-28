'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { downloadsFrom } from '@/lib/content/downloads';
import type {
  ABOUT_RDC, RESEARCH_AREAS, RESEARCH_COMMITTEES, RESEARCH_FACILITIES, RESEARCH_OVERVIEW,
} from '@/lib/content/pages/research-data';

type AboutRdc = typeof ABOUT_RDC;
type Areas = typeof RESEARCH_AREAS;
type CommitteesData = typeof RESEARCH_COMMITTEES;
type Facilities = typeof RESEARCH_FACILITIES;
type Overview = typeof RESEARCH_OVERVIEW;

/* ── Shared primitives ──────────────────────────────────────────── */

const SECTION_CLASS = 'w-full px-4 md:px-10 lg:px-12 py-8 md:py-20';

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-extrabold tracking-[0.26em] uppercase text-primary">
      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.04]">
      {children}
    </h2>
  );
}

function Dek({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 text-muted leading-relaxed text-[clamp(1rem,1.1vw,1.12rem)] max-w-[820px]">
      {children}
    </p>
  );
}

function SectionDivider() {
  return <div className="w-full border-t border-border" />;
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
};

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

/* ── 1 · About R&D Cell ─────────────────────────────────────────── */

export function AboutRDCell({ d }: { d: AboutRdc }) {
  return (
    <section id="about-rdc" className={`${SECTION_CLASS} bg-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>
            {d.titleLead}{' '}
            <em className="font-display italic font-medium text-primary">{d.titleAccent}</em>
          </SectionTitle>
          {d.paragraphs.map((p, i) => (
            <Dek key={i}>{p}</Dek>
          ))}
        </motion.div>

        <motion.blockquote
          variants={fadeUp}
          className="mt-6 md:mt-10 border-l-4 border-primary pl-5 md:pl-7 max-w-[700px]"
        >
          <p className="font-display italic text-foreground text-[clamp(1.1rem,1.6vw,1.4rem)] leading-[1.55]">
            &ldquo;{d.quote}&rdquo;
          </p>
          <footer className="mt-3 font-mono text-[0.72rem] tracking-[0.18em] uppercase text-muted">
            {d.quoteBy}
          </footer>
        </motion.blockquote>

        <motion.div variants={fadeUp} className="mt-6 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {d.stats.map((s, i) => (
            <div key={i} className="rounded-2xl border border-border bg-cream-2 p-4 md:p-6">
              <div className="font-sans font-black text-foreground text-[clamp(1.6rem,2.8vw,2.2rem)] tracking-tighter-2 leading-none">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[0.65rem] font-bold tracking-[0.18em] uppercase text-muted leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 2 · Research Areas / Thrust Areas ─────────────────────────── */

const TONES = ['green', 'orange'] as const;

export function ResearchAreas({ d }: { d: Areas }) {
  return (
    <section id="areas" className={`${SECTION_CLASS} bg-cream-2`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>
            {d.titleLead}{' '}
            <em className="font-display italic font-medium text-primary">{d.titleAccent}</em>
          </SectionTitle>
          <Dek>{d.intro}</Dek>
        </motion.div>

        <motion.div
          variants={stagger}
          className="mt-6 md:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5"
        >
          {d.departments.map(({ name, areas }, i) => {
            const tone = TONES[i % TONES.length];
            return (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white rounded-2xl border border-border p-4 md:p-7 flex flex-col gap-3 md:gap-4"
            >
              <div
                className={`w-10 h-1 rounded-full ${
                  tone === 'green' ? 'bg-primary' : 'bg-secondary'
                }`}
              />
              <h3 className="font-sans font-extrabold text-foreground text-[1.05rem] leading-snug">
                {name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {areas.map((a, j) => (
                  <li
                    key={j}
                    className={`px-3 py-1 rounded-full text-[0.75rem] font-medium border ${
                      tone === 'green'
                        ? 'border-primary/20 text-primary bg-primary/[0.04]'
                        : 'border-secondary/20 text-secondary bg-secondary/[0.04]'
                    }`}
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 3 · Committees ─────────────────────────────────────────────── */

const COMMITTEE_TONES = [
  { card: 'border-border bg-ink text-white', code: 'text-warm', name: 'text-white', body: 'text-white/70', duty: 'text-white/65', dot: 'bg-warm' },
  { card: 'border-primary/20 bg-primary/[0.03]', code: 'text-primary', name: 'text-foreground', body: 'text-muted', duty: 'text-muted', dot: 'bg-primary' },
];

export function Committees({ d }: { d: CommitteesData }) {
  return (
    <section id="committees" className={`${SECTION_CLASS} bg-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>
            {d.titleLead}{' '}
            <em className="font-display italic font-medium text-primary">{d.titleAccent}</em>
          </SectionTitle>
          <Dek>{d.intro}</Dek>
        </motion.div>

        <motion.div
          variants={stagger}
          className="mt-6 md:mt-10 grid md:grid-cols-2 gap-4 md:gap-6 max-w-[900px]"
        >
          {d.committees.map((c, i) => {
            const tone = COMMITTEE_TONES[i % COMMITTEE_TONES.length];
            return (
              <motion.div key={i} variants={fadeUp} className={`rounded-2xl border p-5 md:p-8 ${tone.card}`}>
                <div className={`font-mono text-[0.68rem] font-bold tracking-[0.22em] uppercase mb-3 ${tone.code}`}>
                  {c.code}
                </div>
                <h3 className={`font-sans font-extrabold text-[1.2rem] leading-snug mb-4 ${tone.name}`}>
                  {c.name}
                </h3>
                <p className={`text-[0.93rem] leading-relaxed mb-6 ${tone.body}`}>{c.description}</p>
                <ul className="space-y-2">
                  {c.duties.map((r, j) => (
                    <li key={j} className={`flex items-start gap-2.5 text-[0.85rem] ${tone.duty}`}>
                      <span className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${tone.dot}`} />
                      {r}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 4 · Sponsored Research Projects ───────────────────────────── */

export function SponsoredProjects({ d }: { d: Overview }) {
  return (
    <section id="sponsored-projects" className={`${SECTION_CLASS} bg-cream-2`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.projectsEyebrow}</Eyebrow>
          <SectionTitle>
            {d.projectsTitle}{' '}
            <em className="font-display italic font-medium text-primary">{d.projectsAccent}</em>
          </SectionTitle>
          <Dek>{d.projectsIntro}</Dek>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 md:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-[700px]">
          {d.projectsStats.map((s, i) => (
            <div key={i} className="rounded-xl border border-border bg-white p-4 md:p-5 text-center">
              <div className="font-sans font-black text-primary text-[1.7rem] tracking-tighter-2 leading-none">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[0.63rem] font-bold tracking-[0.16em] uppercase text-muted leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp}>
          <h3 className="mt-8 md:mt-12 mb-3 md:mb-5 font-sans font-extrabold text-foreground text-[1.1rem]">
            {d.partnersHeading}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {d.partners.map((a, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-border bg-white p-4 md:p-5">
                <div className="w-1 self-stretch rounded-full bg-primary/30 shrink-0" />
                <div>
                  <div className="font-sans font-bold text-foreground text-[0.95rem]">{a.name}</div>
                  <div className="mt-1 text-muted text-[0.84rem] leading-relaxed">{a.description}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10">
          <Link
            href={d.projectsLink}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold text-[0.9rem] hover:bg-primary/90 transition-colors"
          >
            {d.projectsButton}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 5 · Research Centres ───────────────────────────────────────── */

export function ResearchCentres({ d }: { d: Overview }) {
  return (
    <section id="centers" className={`${SECTION_CLASS} bg-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.centresEyebrow}</Eyebrow>
          <SectionTitle>
            {d.centresTitle}{' '}
            <em className="font-display italic font-medium text-primary">{d.centresAccent}</em>
          </SectionTitle>
          <Dek>{d.centresIntro}</Dek>
        </motion.div>

        <motion.div variants={stagger} className="mt-6 md:mt-10 space-y-3 md:space-y-5">
          {d.centres.map(({ code, name, description, areas }, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid md:grid-cols-[auto_1fr] gap-4 md:gap-6 rounded-2xl border border-border bg-white p-4 md:p-7 hover:border-primary/30 transition-colors"
            >
              <div className="flex flex-col items-start md:items-center gap-1 md:w-20 md:pt-1">
                <span className="font-sans font-black text-foreground text-[2rem] tracking-tighter-2 leading-none tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.65rem] font-bold tracking-[0.2em] uppercase text-primary">
                  {code}
                </span>
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-foreground text-[1.1rem] leading-snug mb-3">
                  {name}
                </h3>
                <p className="text-muted text-[0.93rem] leading-relaxed mb-4">{description}</p>
                <div className="flex flex-wrap gap-2">
                  {areas.map((a, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full border border-primary/20 text-primary text-[0.75rem] font-medium bg-primary/[0.04]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5 md:mt-8">
          <Link
            href={d.centresLink}
            className="inline-flex items-center gap-2 font-sans font-bold text-[0.9rem] text-primary hover:gap-3 transition-all"
          >
            {d.centresButton}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 6 · Research Facilities ────────────────────────────────────── */

export function ResearchFacilities({ d }: { d: Facilities }) {
  return (
    <section id="facilities" className={`${SECTION_CLASS} bg-ink text-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SectionTitle>
            <span className="text-white">
              {d.titleLead}{' '}
              <em className="font-display italic font-medium text-warm">{d.titleAccent}</em>
            </span>
          </SectionTitle>
          <p className="mt-4 text-white/60 leading-relaxed text-[clamp(1rem,1.1vw,1.12rem)] max-w-[820px]">
            {d.intro}
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          className="mt-6 md:mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
        >
          {d.labs.map((f, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:p-6 hover:bg-white/[0.07] transition-colors"
            >
              <div className="font-mono text-[0.6rem] font-bold tracking-[0.22em] uppercase text-warm/70 mb-3">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-sans font-extrabold text-white text-[1.05rem] leading-snug mb-2">
                {f.name}
              </h3>
              <p className="text-white/55 text-[0.88rem] leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 7 · Research Policies ──────────────────────────────────────── */

export function ResearchPolicies({ d }: { d: Overview }) {
  return (
    <section id="policies" className={`${SECTION_CLASS} bg-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.policiesEyebrow}</Eyebrow>
          <SectionTitle>
            {d.policiesTitle}{' '}
            <em className="font-display italic font-medium text-primary">{d.policiesAccent}</em>
          </SectionTitle>
          <Dek>{d.policiesIntro}</Dek>
        </motion.div>

        <motion.div
          variants={stagger}
          className="mt-6 md:mt-10 grid sm:grid-cols-2 gap-3 md:gap-5 max-w-[900px]"
        >
          {d.policies.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="rounded-xl border border-border bg-cream-2 p-4 md:p-6"
            >
              <h3 className="font-sans font-extrabold text-foreground text-[1rem] mb-2">
                {p.name}
              </h3>
              <p className="text-muted text-[0.88rem] leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5 md:mt-8">
          <Link
            href={d.policiesLink}
            className="inline-flex items-center gap-2 font-sans font-bold text-[0.9rem] text-primary hover:gap-3 transition-all"
          >
            {d.policiesButton}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 8 · Publications ───────────────────────────────────────────── */

export function Publications({ d }: { d: Overview }) {
  return (
    <section id="publications" className={`${SECTION_CLASS} bg-cream-2`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.publicationsEyebrow}</Eyebrow>
          <SectionTitle>
            {d.publicationsTitle}{' '}
            <em className="font-display italic font-medium text-primary">{d.publicationsAccent}</em>
          </SectionTitle>
          <Dek>{d.publicationsIntro}</Dek>
        </motion.div>

        <motion.div
          variants={stagger}
          className="mt-6 md:mt-10 grid grid-cols-3 sm:grid-cols-6 gap-2 md:gap-3"
        >
          {d.publicationYears.map(({ year, count }, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="rounded-xl border border-border bg-white p-3 md:p-5 text-center"
            >
              <div className="font-sans font-black text-primary text-[1.5rem] tracking-tighter-2 leading-none">
                {count}
              </div>
              <div className="mt-2 font-mono text-[0.63rem] font-bold tracking-[0.14em] uppercase text-muted">
                {year}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5 md:mt-8 flex flex-wrap gap-4">
          <Link
            href={d.publicationsLink}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold text-[0.9rem] hover:bg-primary/90 transition-colors"
          >
            {d.publicationsButton}
          </Link>
          <Link
            href={d.patentsLink}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-semibold text-[0.9rem] hover:bg-primary hover:text-white transition-colors"
          >
            {d.patentsButton}
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 9 · Downloads ──────────────────────────────────────────────── */

export type DownloadsProps = {
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  intro?: string;
  email?: string;
  note?: string;
  /** Repeater rows from research/downloads; the bundled list is used while it is empty. */
  documents?: unknown;
  downloadLabel: string;
  requestLabel: string;
};

/**
 * Every text and the document list come from the CMS section research/downloads
 * (edited under Research, Downloads in the admin). A document with a file gets a
 * Download link; one without gets a Request link that emails the R&D Cell.
 */
export function Downloads({
  eyebrow = '09 · Downloads',
  titleLead = 'Forms and documents',
  titleAccent = 'for researchers.',
  intro = 'Forms and policy documents with a download link are ready to open; for any other document, request it from the R&D Cell by writing to',
  email = 'deanresearch@mlrit.ac.in',
  note = 'Documents are dispatched within two working days of request.',
  documents,
  downloadLabel,
  requestLabel,
}: DownloadsProps) {
  const items = downloadsFrom(documents);

  return (
    <section id="downloads" className={`${SECTION_CLASS} bg-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle>
            {titleLead}{' '}
            <em className="font-display italic font-medium text-primary">{titleAccent}</em>
          </SectionTitle>
          <Dek>
            {intro}{' '}
            <a href={`mailto:${email}`} className="text-primary hover:underline">
              {email}
            </a>.
          </Dek>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 md:mt-10 max-w-[780px]">
          <ul className="divide-y divide-border rounded-2xl border border-border overflow-hidden bg-white">
            {items.map((d, i) => (
              <li key={d.id} className="flex items-center gap-4 px-4 py-3 md:px-6 md:py-4 hover:bg-cream-2 transition-colors group">
                <span className="font-mono text-[0.62rem] font-bold tracking-[0.16em] text-muted/60 w-6 shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-sans text-[0.93rem] text-foreground">{d.title}</span>
                {d.href ? (
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.8rem] font-semibold text-primary hover:underline whitespace-nowrap"
                    aria-label={`Download ${d.title} (PDF)`}
                  >
                    {downloadLabel}
                  </a>
                ) : (
                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent(`Request: ${d.title}`)}`}
                    className="text-[0.8rem] font-semibold text-primary hover:underline whitespace-nowrap"
                    aria-label={`Request ${d.title}`}
                  >
                    {requestLabel}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted text-[0.82rem] italic">{note}</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── 10 · Contact Us ────────────────────────────────────────────── */

export function ContactUs({ d }: { d: Overview }) {
  return (
    <section id="contact" className={`${SECTION_CLASS} bg-ink text-white`}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{d.contactEyebrow}</Eyebrow>
          <SectionTitle>
            <span className="text-white">
              {d.contactTitle}{' '}
              <em className="font-display italic font-medium text-warm">{d.contactAccent}</em>
            </span>
          </SectionTitle>
          <p className="mt-4 text-white/60 leading-relaxed text-[clamp(1rem,1.1vw,1.12rem)] max-w-[720px]">
            {d.contactIntro}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-6 md:mt-10 max-w-[600px]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 md:p-10">
            <div className="font-mono text-[0.65rem] font-bold tracking-[0.22em] uppercase text-warm mb-2">
              {d.contactRole}
            </div>
            <h3 className="font-sans font-black text-white text-[1.5rem] tracking-tight leading-snug mb-1">
              {d.contactName}
            </h3>
            <div className="font-mono text-[0.72rem] tracking-[0.14em] uppercase text-white/50 mb-5 md:mb-8">
              {d.contactInstitute}
            </div>

            <div className="space-y-3 md:space-y-4">
              <a
                href={`tel:${d.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] grid place-items-center shrink-0 group-hover:border-warm/50 group-hover:bg-warm/10 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M13.5 10.5l-2.25-2.25a1 1 0 00-1.415 0l-.96.96A7.08 7.08 0 016.79 7.13l.96-.96a1 1 0 000-1.415L5.5 2.5a1 1 0 00-1.415 0l-1.06 1.06C2.24 4.35 2 5.25 2.19 6.15A12.06 12.06 0 009.85 13.81c.9.19 1.8-.05 2.59-.83l1.06-1.06a1 1 0 000-1.42z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-white/40 mb-0.5">{d.phoneLabel}</div>
                  <div className="font-sans font-semibold text-white text-[1.05rem] group-hover:text-warm transition-colors">
                    {d.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${d.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] grid place-items-center shrink-0 group-hover:border-warm/50 group-hover:bg-warm/10 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <rect x="1.5" y="3.5" width="13" height="9" rx="1" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M1.5 5.5l6.5 4 6.5-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-white/40 mb-0.5">{d.emailLabel}</div>
                  <div className="font-sans font-semibold text-white text-[1.05rem] group-hover:text-warm transition-colors">
                    {d.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] grid place-items-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5S12.5 9.75 12.5 6c0-2.49-2.01-4.5-4.5-4.5zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="pt-1">
                  <div className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-white/40 mb-0.5">{d.officeLabel}</div>
                  <div className="font-sans text-white/75 text-[0.9rem] leading-relaxed">
                    {d.officeAddress.map((line, i) => (
                      <Fragment key={i}>
                        {i > 0 && <br />}
                        {line}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 md:mt-8 pt-4 md:pt-6 border-t border-white/10">
              <a
                href={`mailto:${d.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-warm text-white font-semibold text-[0.9rem] hover:bg-warm/90 transition-colors"
              >
                {d.contactButton}
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── Page composition ───────────────────────────────────────────── */

export default function ResearchOverviewSections({
  rdc, areas, committees, facilities, overview, downloads,
}: {
  rdc: AboutRdc;
  areas: Areas;
  committees: CommitteesData;
  facilities: Facilities;
  overview: Overview;
  downloads: DownloadsProps;
}) {
  return (
    <main>
      <AboutRDCell d={rdc} />
      <SectionDivider />
      <ResearchAreas d={areas} />
      <SectionDivider />
      <Committees d={committees} />
      <SectionDivider />
      <SponsoredProjects d={overview} />
      <SectionDivider />
      <ResearchCentres d={overview} />
      <ResearchFacilities d={facilities} />
      <SectionDivider />
      <ResearchPolicies d={overview} />
      <SectionDivider />
      <Publications d={overview} />
      <SectionDivider />
      <Downloads {...downloads} />
      <ContactUs d={overview} />
    </main>
  );
}
