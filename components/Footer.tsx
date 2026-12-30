'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from './icons';
import { groupRows, isLink } from '@/lib/content/menu';
import type { SITE_FOOTER } from '@/lib/content/pages/site-data';
import { asRepeaterItems, asText } from '@/lib/content/values';

// ── Main nav columns (kept clean — no Careers, no Academics) ──────────────
const MAIN_COLS = [
  {
    head: 'About',
    links: [
      { label: 'About MLRIT',       href: '/about' },
      { label: 'Vision & Mission',  href: '/about/vision-mission/vision-mission' },
      { label: 'Legacy',            href: '/about/legacy' },
      { label: 'Rankings & Awards', href: '/about/rankings-awards' },
      { label: 'Internal Governance', href: '/about/internal-governance' },
      { label: 'Council of Deans and Heads', href: '/about/composition' },
    ],
  },
  {
    head: 'Admissions',
    links: [
      { label: 'Overview',      href: '/admissions' },
      { label: 'Counselling',   href: '/admissions/counselling' },
      { label: 'Scholarships',  href: '/admissions/scholarships' },
      { label: 'Fee Structure', href: '/admissions/fees' },
      { label: 'Why MLRIT',     href: '/admissions/why-mlrit' },
    ],
  },
  {
    head: 'Examinations',
    links: [
      { label: 'Overview',          href: '/examinations' },

      { label: 'Timetable',         href: '/examinations/timetable' },
      { label: 'Regulations',       href: '/examinations/regulations' },
      { label: 'AQAR',              href: '/iqac/aqar' },
    ],
  },
  {
    head: 'Follow Us',
    links: [
      { label: 'LinkedIn',   href: 'https://www.linkedin.com/school/mlr-institute-of-technology/', ext: true },
      { label: 'Instagram',  href: 'https://www.instagram.com/mlritofficial/',                     ext: true },
      { label: 'Facebook',   href: 'https://www.facebook.com/Mlrit/',                              ext: true },
      { label: 'X.com',      href: 'https://x.com/mlritin',                                        ext: true },
      { label: 'YouTube',    href: 'https://www.youtube.com/channel/UCAfZfemyTCM-965RZy6QiGA',    ext: true },
    ],
  },
];

type UsefulLink = (typeof SITE_FOOTER)['usefulLinks'][number];

function UsefulLinkSection({ label, links, open, onToggle }: { label: string; links: UsefulLink[]; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 text-left group"
      >
        <span className={`font-sans font-semibold text-[0.85rem] transition-colors ${open ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}>
          {label}
        </span>
        <svg
          width="14" height="14" viewBox="0 0 14 14" fill="none"
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180 text-primary' : ''}`}
        >
          <path d="M2.5 5l4.5 4 4.5-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? `${links.length * 36}px` : '0px' }}
      >
        <ul className="pb-3 space-y-0.5">
          {links.map((l, i) => (
            <li key={i}>
              <Link
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 py-1 text-[0.85rem] text-muted hover:text-primary transition-colors"
              >
                {l.label}
                {l.external && <span className="text-[0.68rem] opacity-60">↗</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function UsefulLinksAccordion({ title, rows }: { title: string; rows: UsefulLink[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const sections = groupRows(rows.filter((l) => l.group && l.label && isLink(l.href)), (l) => l.group);
  return (
    <div className="col-span-2 md:col-span-4 lg:col-span-1">
      <h5 className="text-primary font-bold text-[0.7rem] tracking-[0.2em] uppercase mb-4">
        {title}
      </h5>
      <div className="divide-y divide-border border border-border rounded-xl overflow-hidden bg-white/60">
        {sections.map(([label, links]) => (
          <div key={label} className="px-4">
            <UsefulLinkSection
              label={label}
              links={links}
              open={openId === label}
              onToggle={() => setOpenId(openId === label ? null : label)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_WATERMARK = 'MLRIT';
const DEFAULT_CRAFTED_LEAD = 'Crafted with passion by ';
const DEFAULT_CRAFTED_NAME = 'The Students';
const DEFAULT_CRAFTED_TAIL = ' of MLRIT';
const DEFAULT_COPYRIGHT = '© 2026 KMR Educational Society';
const DEFAULT_BADGES = ['Affiliated to JNTUH', 'Approved by AICTE'];

export type FooterContent = {
  links?: unknown;
  logos?: unknown;
  watermark?: string;
  craftedLead?: string;
  craftedName?: string;
  craftedTail?: string;
  copyright?: string;
  badges?: unknown;
};

type FooterColumn = { head: string; links: { label: string; href: string; ext?: boolean }[] };

/**
 * Groups the flat CMS link list back into columns, in row order — the first
 * time a `head` appears fixes that column's position. A flat list is what a
 * repeater can express; the nesting is rebuilt here rather than asking an
 * editor to manage two levels.
 *
 * An empty list yields MAIN_COLS verbatim.
 */
function columnsFrom(value: unknown): FooterColumn[] {
  const rows = asRepeaterItems(value);
  if (rows.length === 0) return MAIN_COLS as FooterColumn[];

  const byHead = new Map<string, FooterColumn>();
  for (const row of rows) {
    const head = asText(row.head);
    const label = asText(row.label);
    const href = asText(row.href);
    if (!head || !label || !href) continue;

    if (!byHead.has(head)) byHead.set(head, { head, links: [] });
    byHead.get(head)!.links.push({
      label,
      href,
      ext: asText(row.external).toLowerCase() === 'yes' || undefined,
    });
  }

  const columns = [...byHead.values()];
  return columns.length > 0 ? columns : (MAIN_COLS as FooterColumn[]);
}

export default function Footer({ text, ...props }: FooterContent & { text: typeof SITE_FOOTER }) {
  const columns = columnsFrom(props.links);

  const badgeRows = asRepeaterItems(props.badges);
  const badges =
    badgeRows.length > 0
      ? badgeRows.map((row) => asText(row.label)).filter(Boolean)
      : DEFAULT_BADGES;

  const watermark = props.watermark?.trim() || DEFAULT_WATERMARK;
  const craftedLead = props.craftedLead?.trim() || DEFAULT_CRAFTED_LEAD;
  const craftedName = props.craftedName?.trim() || DEFAULT_CRAFTED_NAME;
  const craftedTail = props.craftedTail?.trim() || DEFAULT_CRAFTED_TAIL;
  const copyright = props.copyright?.trim() || DEFAULT_COPYRIGHT;
  return (
    <footer className="bg-warm-light border-t border-border relative isolate">

      {/* Main footer grid */}
      <div className="w-full px-6 md:px-10 lg:px-12 pt-16 md:pt-24 pb-10 md:pb-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-8">

          {/* 4 main columns */}
          {columns.map((c) => (
            <div key={c.head}>
              <h5 className="text-primary font-bold text-[0.7rem] tracking-[0.2em] uppercase mb-4">
                {c.head}
              </h5>
              <ul className="space-y-1">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={'ext' in l && l.ext ? '_blank' : undefined}
                      rel={'ext' in l && l.ext ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 py-1.5 text-[0.9rem] text-foreground hover:text-primary transition-colors"
                    >
                      {l.label}
                      {'ext' in l && l.ext && <span className="text-[0.68rem] text-muted">↗</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Useful Links — 5th column with single-open accordion */}
          <UsefulLinksAccordion title={text.usefulTitle} rows={text.usefulLinks} />

        </div>
      </div>

      {/* Back to top — sits above the watermark, clear of the floating chat button */}
      <div className="w-full px-6 md:px-10 lg:px-12 pt-6 flex justify-end">
        <BackToTop label={text.backToTop} />
      </div>

      {/* Big watermark + crafted line */}
      <div className="text-center overflow-hidden pt-5">
        <div
          className="font-sans font-black uppercase leading-[0.92] tracking-tighter-3 select-none text-[clamp(2.75rem,16vw,4.5rem)] md:text-[clamp(8rem,28vw,24rem)]"
          style={{
            backgroundImage:
              'linear-gradient(180deg, #161616 0%, #2b1605 25%, #6a2f00 45%, #e85d04 62%, #ffb27a 82%, rgba(245,239,229,0) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
        >
          {watermark}
        </div>
        <p className="mt-3 mb-6 tracking-[0.22em] uppercase select-none" style={{ fontSize: '0.68rem', color: '#9a9080' }}>
          <span className="font-display italic" style={{ fontStyle: 'italic', letterSpacing: '0.18em' }}>{craftedLead}</span>
          <span className="font-sans font-black not-italic" style={{ color: '#3d3328', letterSpacing: '0.22em' }}>{craftedName}</span>
          <span className="font-display italic" style={{ fontStyle: 'italic', letterSpacing: '0.18em' }}>{craftedTail}</span>
        </p>
      </div>

      {/* Bottom legal */}
      <div className="border-t border-border">
        <div className="w-full px-6 md:px-10 lg:px-12 py-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8rem] text-muted font-sans">
          <span>{copyright}</span>
          {badges.map((badge) => (
            <span key={badge}>
              <span className="text-subtle mr-1">·</span>
              {badge}
            </span>
          ))}
          <span>
            <span className="text-subtle mr-1">·</span>
            <Link href={text.cookiesHref} className="hover:text-primary transition-colors">{text.cookiesLabel}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="ml-auto inline-flex items-center gap-3.5 text-[0.7rem] font-bold tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors group"
      aria-label={label}
    >
      {label}
      <span className="w-11 h-11 lg:w-10 lg:h-10 rounded-full border-[1.4px] border-foreground inline-flex items-center justify-center transition-all group-hover:bg-primary group-hover:border-primary group-hover:text-white group-hover:-translate-y-0.5">
        <ArrowUp className="w-4 h-4" />
      </span>
    </button>
  );
}
