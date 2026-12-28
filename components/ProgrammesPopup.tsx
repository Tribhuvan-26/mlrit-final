'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight } from '@/components/icons';

const UG = [
  { dept: 'CSE',     name: 'Computer Science & Engineering',  meta: 'B.Tech · 4 Yrs', href: '/departments/cse' },
  { dept: 'AIML',    name: 'AI & Machine Learning',           meta: 'B.Tech · 4 Yrs', href: '/departments/aiml' },
  { dept: 'CSE-DS',  name: 'CSE — Data Science',              meta: 'B.Tech · 4 Yrs', href: '/departments/cse-ds' },
  { dept: 'CSIT',    name: 'CS & Information Technology',     meta: 'B.Tech · 4 Yrs', href: '/departments/csit' },
  { dept: 'IT',      name: 'Information Technology',          meta: 'B.Tech · 4 Yrs', href: '/departments/it' },
  { dept: 'ECE',     name: 'Electronics & Communication',     meta: 'B.Tech · 4 Yrs', href: '/departments/ece' },
  { dept: 'EEE',     name: 'Electrical & Electronics',        meta: 'B.Tech · 4 Yrs', href: '/departments/eee' },
  { dept: 'MECH',    name: 'Mechanical Engineering',          meta: 'B.Tech · 4 Yrs', href: '/departments/mechanical' },
  { dept: 'AERO',    name: 'Aeronautical Engineering',        meta: 'B.Tech · 4 Yrs', href: '/departments/aeronautical' },
];

const PG = [
  { dept: 'MBA',        name: 'Master of Business Administration', meta: 'MBA · 2 Yrs',    href: '/departments/pg' },
  { dept: 'M.Tech',     name: 'Computer Science',                  meta: 'M.Tech · 2 Yrs', href: '/departments/pg' },
  { dept: 'M.Tech',     name: 'VLSI System Design',                meta: 'M.Tech · 2 Yrs', href: '/departments/pg' },
  { dept: 'M.Tech',     name: 'Power Systems',                     meta: 'M.Tech · 2 Yrs', href: '/departments/pg' },
  { dept: 'M.Tech',     name: 'Aerospace Propulsion',              meta: 'M.Tech · 2 Yrs', href: '/departments/pg' },
  { dept: 'Ph.D',       name: 'Doctoral Programmes',               meta: '5 disciplines',   href: '/departments/pg' },
];

export default function ProgrammesPopup({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'ug' | 'pg'>('ug');
  const ref = useRef<HTMLDivElement>(null);

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  /* Close on Escape */
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  const list = tab === 'ug' ? UG : PG;

  return (
    <div ref={ref} className="relative">
      {/* Trigger button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-2 rounded-full bg-[#e85d04] text-white px-7 py-3.5 text-[0.8rem] font-bold uppercase tracking-[0.08em] shadow-[0_10px_28px_-10px_rgba(232,93,4,0.7)] hover:bg-[#c94f02] hover:-translate-y-[1px] transition-all duration-200"
      >
        {label}
        <ChevronRight
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>

      {/* Popup */}
      {open && (
        <div
          role="dialog"
          aria-label="Programmes"
          className="absolute top-full left-0 mt-3 w-80 sm:w-96 bg-paper border border-border rounded-2xl shadow-[0_16px_48px_-8px_rgba(15,15,15,0.22)] z-[800] overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex border-b border-border">
            {(['ug', 'pg'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                  tab === t
                    ? 'text-primary border-b-2 border-primary -mb-px bg-primary/[0.04]'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {t === 'ug' ? 'Undergraduate' : 'Postgraduate'}
              </button>
            ))}
          </div>

          {/* List */}
          <ul className="max-h-72 overflow-y-auto divide-y divide-border/60">
            {list.map((p, i) => (
              <li key={i}>
                <Link
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-primary/[0.04] transition-colors group"
                >
                  <span className="shrink-0 w-14 text-[0.65rem] font-bold uppercase tracking-wide text-primary bg-primary/10 border border-primary/20 rounded-md px-1.5 py-0.5 text-center leading-tight">
                    {p.dept}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs font-semibold text-foreground truncate">{p.name}</span>
                    <span className="block text-[0.7rem] text-muted mt-0.5">{p.meta}</span>
                  </span>
                  <ChevronRight className="w-3 h-3 text-muted group-hover:text-primary transition-colors shrink-0" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div className="border-t border-border px-4 py-2.5">
            <Link
              href="/departments"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-primary hover:underline underline-offset-2"
            >
              View all departments →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
