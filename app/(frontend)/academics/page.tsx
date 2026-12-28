import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Reveal, { Stagger, StaggerItem } from '@/components/motion/Reveal';
import SideQuickNav from '@/components/SideQuickNav';
import AcademicsQuickNav from '@/components/AcademicsQuickNav';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { ACADEMICS_OVERVIEW } from '@/lib/content/pages/admissions-data';
import { ACADEMICS_QUICK_NAV, sectionsOf } from '@/lib/content/pages/admissions-data-nav';
import { asText } from '@/lib/content/values';

export const metadata: Metadata = {
  title: 'Academics — MLR Institute of Technology',
  description: 'Outcome-based, autonomous engineering education at MLRIT. UG / PG programmes across 10 branches, research-led curriculum, JNTUH-affiliated, AICTE-approved, NBA accredited.',
};

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default async function AcademicsPage() {
  const row = await getSection('academics', 'overview').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('academics/overview', ACADEMICS_OVERVIEW);
  const nav = await getPageData('academics/quick-nav', ACADEMICS_QUICK_NAV);
  return (
    <>
      <PageHeader
        eyebrow="Academics"
        title="Education that"
        italic="adapts faster than industry."
        dek="An autonomous, outcome-based, research-led academic system. Ten engineering branches at the undergraduate level, four M.Tech specialisations, an MBA programme, and doctoral research across five disciplines."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Academics' }]}
        variant="green"
      />
      <AcademicsQuickNav active="/academics" />

      <div className="lg:flex lg:gap-0 items-start">
        <aside className="hidden lg:block lg:w-56 shrink-0 self-start sticky top-28">
          <div className="pt-12 pl-6">
            <SideQuickNav items={sectionsOf(nav, '/academics')} />
          </div>
        </aside>
        {/* Mobile: flex column so "Pick your thread" (Explore) can sit first;
            md+ is a plain block, keeping the original Framework → Explore order. */}
        <div className="flex-1 min-w-0 flex flex-col md:block">

          {/* FRAMEWORK */}
          <section id="framework" className="bg-white py-7 md:py-14">
            <div className="w-full px-4 md:px-10 lg:px-12">
              <Reveal>
                <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-primary">{copy('howWeTeach', 'How We Teach')}</span>
                <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">{copy('theFour', 'The four')}<span className="font-display italic font-medium" style={gradientText}>{copy('frameworks', 'frameworks.')}</span>
                </h2>
                <p className="mt-4 max-w-[720px] text-muted leading-relaxed">{copy('everyAcademicDecisionAt', 'Every academic decision at MLRIT runs through four lenses — outcome-based teaching, autonomy of regulation, industry integration, and research-led depth.')}</p>
              </Reveal>
              <Stagger className="mt-8 md:mt-12 grid md:grid-cols-2 gap-3 md:gap-5" delay={0.1}>
                {d.frameworkCards.map((f, i) => (
                  <StaggerItem key={i}>
                    <div className="rounded-2xl border border-border bg-white p-5 md:p-8 h-full hover:border-primary transition-colors">
                      <div className="font-mono text-[0.66rem] font-bold tracking-[0.2em] uppercase text-primary">{f.tag}</div>
                      <h3 className="mt-3 font-sans font-extrabold text-foreground text-xl md:text-2xl tracking-tighter-2">{f.title}</h3>
                      <p className="mt-3 text-muted leading-relaxed">{f.body}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>

          {/* HUB LINKS */}
          <section id="explore" className="order-first md:order-none bg-warm-light py-7 md:py-14">
            <div className="w-full px-4 md:px-10 lg:px-12">
              <Reveal>
                <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy('explore', 'Explore')}</span>
                <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">{copy('pickYour', 'Pick your')}<span className="font-display italic font-medium" style={gradientText}>{copy('thread', 'thread.')}</span>
                </h2>
              </Reveal>
              <Stagger className="mt-8 md:mt-12 grid md:grid-cols-2 gap-3 md:gap-5" delay={0.08}>
                {d.programmeCards.map((h, i) => (
                  <StaggerItem key={i}>
                    <Link href={h.link} className="block rounded-2xl border border-border bg-white p-4 md:p-7 hover:border-primary hover:-translate-y-1 transition-all h-full">
                      <div className="font-mono text-[0.66rem] font-bold tracking-[0.2em] uppercase text-primary">{h.tag}</div>
                      <h3 className="mt-2 font-sans font-extrabold text-foreground text-xl">{h.title}</h3>
                      <p className="mt-3 text-muted leading-relaxed text-[0.96rem]">{h.body}</p>
                      <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold text-sm">{copy('open', 'Open →')}</div>
                    </Link>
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
