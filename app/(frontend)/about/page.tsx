import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import AboutQuickNav from '@/components/AboutQuickNav';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { ABOUT_OVERVIEW } from '@/lib/content/pages/about-data';
import { ABOUT_NAV, jumpLinksFor } from '@/lib/content/pages/about-data-nav';
import { asText } from '@/lib/content/values';

export const metadata: Metadata = {
  title: 'About MLRIT — Marri Laxman Reddy Institute of Technology',
  description:
    'Founded in 2005, MLRIT is a premier autonomous engineering institution under KMR Educational Society, affiliated to JNTUH and approved by AICTE, located at Dundigal, Hyderabad.',
};

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
};

export default async function AboutPage() {
  const row = await getSection('about', 'overview').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('about/overview', ABOUT_OVERVIEW);
  const nav = await getPageData('about/quick-nav', ABOUT_NAV);
  return (
    <>
      <PageHeader
        eyebrow="About MLRIT"
        title="Twenty years of"
        italic="building engineers."
        dek="MLR Institute of Technology — Dundigal, Hyderabad. An autonomous, JNTUH-affiliated, AICTE-approved engineering institution founded in 2005 by the KMR Educational Society."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        variant="green"
      />

      {/* Quick nav — shared component with premium styling */}
      <AboutQuickNav active="/about" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-8 pl-6">
            <SideQuickNav items={jumpLinksFor(nav, '/about')} />
          </div>
        </aside>

        <div className="flex-1 min-w-0">

          {/* ── OUR STORY ──────────────────────────────────────────────────────── */}
          <section id="story" className="bg-white py-6 md:py-14">
            <div className="w-full px-4 md:px-10 lg:px-12 grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-14 items-start">
              <Reveal preset="right">
                <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-primary">{copy('ourStory', 'Our Story')}</span>
                <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">{copy('fromAVisionIn', 'From a vision in 2005')}<br />
                  <span className="font-display italic font-medium" style={gradientText}>{copy('toABenchmarkToday', 'to a benchmark today.')}</span>
                </h2>
                <div className="mt-5 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                  {d.stats.map((s, i) => (
                    <div key={i} className="rounded-xl border border-border bg-warm-light p-3 md:p-4">
                      <p className="font-sans font-black text-foreground text-[1.25rem] md:text-[1.5rem] tracking-tighter">{s.value}</p>
                      <p className="font-mono text-[0.65rem] text-muted tracking-wide uppercase mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal preset="up" delay={0.1}>
                <div className="space-y-3 md:space-y-4 text-foreground leading-relaxed text-[0.95rem] md:text-[1.05rem]">
                  <p>
                    {d.foundedLead}{' '}
                    <strong>{copy('sriMarriLaxmanReddy', 'Sri Marri Laxman Reddy Garu')}</strong> {d.foundedMiddle}{' '}
                    <strong>{copy('kmrEducationalSociety', 'KMR Educational Society')}</strong>{copy('withAClearPurpose', ', with a clear purpose — to bring rigorous, industry-aligned engineering education to Telangana.')}</p>
                  <p>
                    {d.growthLead}{' '}
                    <strong>{copy('autonomousStatus', 'autonomous status')}</strong> {d.growthMiddle}{' '}
                    <strong>{copy('naacInstitutionalAccreditation', 'NAAC institutional accreditation')}</strong>,{' '}
                    <strong>{copy('nbaProgrammeLevelAccreditation', 'NBA programme-level accreditation')}</strong>{copy('acrossFiveBranchesAnd', 'across five branches, and a consistent place in NIRF engineering rankings.')}</p>
                  <p>
                    {d.alumniLead}{' '}
                    <em>{copy('rightEducationBrightPlacements', 'right education, bright placements.')}</em>
                  </p>
                </div>
                <div className="mt-5 md:mt-8 flex flex-wrap gap-4">
                  <Link
                    href={d.legacyLink}
                    className="inline-flex items-center gap-2 text-primary font-semibold text-[0.9rem] hover:gap-3 transition-all"
                  >{copy('readOurFullLegacy', 'Read our full legacy →')}</Link>
                  <Link
                    href={d.timelineLink}
                    className="inline-flex items-center gap-2 text-muted font-semibold text-[0.9rem] hover:text-primary hover:gap-3 transition-all"
                  >{copy('viewTimeline', 'View timeline →')}</Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ── SIX PILLARS ────────────────────────────────────────────────────── */}
          <section id="pillars" className="bg-warm-light py-8 md:py-16">
            <div className="w-full px-4 md:px-10 lg:px-12">
              <Reveal>
                <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('whatDefinesUs', 'What Defines Us')}</span>
                <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">
                  {d.pillarsHeading}{' '}
                  <span className="font-display italic font-medium" style={gradientText}>{copy('mlrit', 'MLRIT.')}</span>
                </h2>
              </Reveal>
              <Stagger className="mt-8 md:mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5" delay={0.07}>
                {d.pillars.map((p, i) => (
                  <StaggerItem key={i}>
                    <div className="rounded-2xl border border-border bg-white p-4 md:p-7 h-full hover:border-primary hover:-translate-y-1 transition-all">
                      <div className="font-mono text-[0.62rem] font-bold tracking-[0.2em] uppercase text-primary mb-1">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <h3 className="mt-1 font-sans font-extrabold text-foreground text-base md:text-xl tracking-tight">{p.title}</h3>
                      <p className="mt-1.5 md:mt-3 text-muted leading-relaxed text-[0.85rem] md:text-[0.96rem]">{p.body}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>


        </div>
      </div>
    </>
  );
}
