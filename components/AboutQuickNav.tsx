'use client';

import { createContext, useContext } from 'react';
import Link from 'next/link';

import { ABOUT_NAV, jumpLinksFor } from '@/lib/content/pages/about-data-nav';
import { useHideOnScroll } from '@/lib/useHideOnScroll';

const NavContext = createContext(ABOUT_NAV);

/** Set in about/layout.tsx: some pages render the nav from a client component. */
export function AboutNavProvider({ value, children }: { value: typeof ABOUT_NAV; children: React.ReactNode }) {
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export default function AboutQuickNav({ active }: { active: string }) {
  const hidden = useHideOnScroll();
  const nav = useContext(NavContext);
  const activeSections = jumpLinksFor(nav, active);

  return (
    <nav
      className={`relative bg-white/95 backdrop-blur-md border-b border-border sticky top-[var(--subnav-top)] z-30 transition-[top,transform] duration-300 ease-out-quart lg:translate-y-0 ${
        hidden ? 'lg:-translate-y-full' : 'translate-y-0'
      }`}
      aria-label="About sub-navigation"
    >
      <span aria-hidden className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="w-full px-4 md:px-10 lg:px-12">
        {/* Mobile / tablet — compact pills, wraps so every option is visible without scrolling */}
        <div className="flex flex-wrap gap-1 py-1.5 lg:hidden">
          {nav.tabs.map((l, i) => (
            <Link
              key={i}
              href={l.href}
              className={`px-2.5 py-1 rounded-full text-[0.7rem] leading-tight font-medium border transition-colors whitespace-nowrap ${
                l.href === active
                  ? 'bg-primary text-white border-primary font-semibold'
                  : 'bg-white text-muted border-border hover:border-primary hover:text-foreground'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        {activeSections.length > 0 && (
          <div className="flex flex-wrap gap-1 pb-1.5 border-t border-border/50 pt-1 lg:hidden">
            {activeSections.map((s, i) => (
              <a
                key={i}
                href={`#${s.id}`}
                className="px-2 py-0.5 rounded-full text-[0.65rem] leading-tight font-medium bg-orange-50 text-primary border border-primary/20 hover:bg-primary/10 transition-colors whitespace-nowrap"
              >
                {s.label}
              </a>
            ))}
          </div>
        )}

        {/* Desktop — premium underline tabs with pulsing dot */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {nav.tabs.map((l, i) => {
            const isActive = l.href === active;
            return (
              <Link
                key={i}
                href={l.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative shrink-0 px-4 py-4 font-sans text-[0.9rem] whitespace-nowrap transition-all duration-300 ${
                  isActive ? 'text-primary font-bold' : 'text-muted hover:text-foreground font-medium'
                }`}
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  {l.label}
                </span>
                <span
                  aria-hidden
                  className={`absolute left-3 right-3 bottom-0 h-[3px] rounded-full transition-all duration-300 ${
                    isActive ? 'bg-primary opacity-100' : 'bg-primary opacity-0 group-hover:opacity-40'
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
