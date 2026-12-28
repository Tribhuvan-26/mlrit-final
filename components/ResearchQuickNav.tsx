import Link from 'next/link';

import { getPageData } from '@/lib/content/page-data';
import { RESEARCH_TABS } from '@/lib/content/pages/research-data';

export default async function ResearchQuickNav({ active }: { active: string }) {
  const { tabs } = await getPageData('research/quick-nav', RESEARCH_TABS);
  return (
    <nav
      className="relative bg-white border-b border-border sticky top-[var(--subnav-top)] z-30"
      aria-label="Research sub-navigation"
    >
      {/* Mobile — wrapping pill buttons */}
      <div className="lg:hidden w-full px-4 py-1.5 flex flex-wrap gap-1">
        {tabs.map((t, i) => (
          <Link
            key={i}
            href={t.href}
            className={`px-2.5 py-1 rounded-full text-[0.7rem] leading-tight font-medium border transition-colors whitespace-nowrap ${
              t.href === active
                ? 'bg-primary text-white border-primary font-semibold'
                : 'bg-white text-muted border-border hover:border-primary/50 hover:text-foreground'
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {/* Desktop — horizontal tab strip */}
      <div
        className="hidden lg:flex items-stretch w-full px-6 md:px-10 lg:px-12 overflow-x-auto"
        style={{ scrollbarWidth: 'none' }}
      >
        {tabs.map((t, i) => {
          const isActive = t.href === active;
          return (
            <Link
              key={i}
              href={t.href}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative shrink-0 flex items-center px-4 py-0 h-12 font-sans text-[0.875rem] whitespace-nowrap transition-colors duration-200 ${
                isActive
                  ? 'text-primary font-bold'
                  : 'text-muted hover:text-foreground font-medium'
              }`}
            >
              {t.label}
              <span
                aria-hidden
                className={`absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-primary opacity-100'
                    : 'bg-primary opacity-0 group-hover:opacity-30'
                }`}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
