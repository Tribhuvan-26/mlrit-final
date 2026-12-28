'use client';

import { asText } from '@/lib/content/values';
import type { PLACEMENTS_ALUMNI } from '@/lib/content/pages/placements-data-alumni';
import Reveal from '@/components/motion/Reveal';
import AlumniGlobe from '@/components/placements/AlumniGlobe';
import PageHeader from '@/components/PageHeader';
import PlacementHeadContact from '@/components/placements/PlacementHeadContact';
import PlacementsQuickNav from '@/components/PlacementsQuickNav';
import { usePathname } from 'next/navigation';
import SideQuickNav from '@/components/SideQuickNav';

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default function PlacementsAlumniPageView({ content, d }: {
  content: Record<string, unknown>;
  d: typeof PLACEMENTS_ALUMNI;
}) {
  const copy = (key: string, fallback: string) => asText(content[key], fallback);
  const pathname = usePathname();
  return (
    <main>
      <PageHeader
        eyebrow="Placements"
        title="Alumni"
        italic="worldwide."
        dek="7,000+ MLRIT alumni working at leading MNCs and startups across the globe."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Placements', href: '/placements/overview' }, { label: 'Alumni' }]}
        variant="green"
        aside={<PlacementHeadContact />}
      />
      <PlacementsQuickNav active={pathname} />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={[{ id: 'alumni', label: d.sideNavLabel }]} />
          </div>
        </aside>
        <div className="flex-1 min-w-0">

      {/* Re-Member section */}
      <section id="alumni" className="bg-ink text-white py-6 md:py-14">
        <div className="w-full px-6 md:px-10 lg:px-12">
          <div className="max-w-[760px]">
            <Reveal>
              <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-warm/55">{copy('alumniNetwork', 'Alumni Network')}</span>
              <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-white text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.04]">
                {d.headingLead}<span className="font-display italic font-medium text-warm">{copy('member', 'Member.')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 text-white/65 leading-relaxed text-[1.06rem] max-w-[640px]">
                {d.intro}
              </p>
              <p className="mt-4 text-white/55 leading-relaxed text-[0.96rem] max-w-[600px]">
                {d.introSecond}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-6 md:mt-10 grid sm:grid-cols-3 gap-5">
                {d.cards.map((card, i) => (
                  <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="w-2 h-2 rounded-full bg-warm mb-3" aria-hidden />
                    <h3 className="font-sans font-semibold text-white text-[0.95rem] mb-1">{card.title}</h3>
                    <p className="text-white/50 text-[0.82rem] leading-relaxed">{card.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-6 md:mt-10 flex flex-wrap gap-4 items-center">
                {/* Alumni portal URL not yet confirmed — link intentionally withheld */}
                <span
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-warm text-white font-semibold text-[0.92rem] cursor-not-allowed opacity-70"
                  aria-label="Alumni portal — link coming soon"
                  title={d.portalTooltip}
                >{copy('alumniPortalComingSoon', 'Alumni Portal — Coming Soon')}</span>
                <a
                  href={d.contactButtonLink}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/80 font-semibold text-[0.92rem] hover:border-warm/50 hover:text-white transition-all"
                >{copy('contactTPCell', 'Contact T&P Cell')}</a>
              </div>
              <p className="mt-3 font-mono text-[0.68rem] text-white/30 tracking-wide">{copy('alumniPortalLinkWill', 'Alumni portal link will be published once confirmed by the institution.')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Globe — alumni across the world */}
      <AlumniGlobe d={d} />

        </div>
      </div>
    </main>
  );
}
