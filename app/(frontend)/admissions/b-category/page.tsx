import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { B_CATEGORY } from '@/lib/content/pages/admissions-data';
import { asText } from '@/lib/content/values';

export const metadata: Metadata = {
  title: 'B-Category Admissions — MLRIT',
  description: 'B-Category (Management Quota) admissions at MLR Institute of Technology, Dundigal. Direct admissions for B.Tech programmes.',
};

export default async function BCategoryPage() {
  const row = await getSection('admissions', 'b-category').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  const d = await getPageData('admissions/b-category', B_CATEGORY);
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-[60vh] flex flex-col justify-center overflow-hidden"
        style={{ background: '#01741f' }}
      >
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 70%)' }} />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #e85d04 0%, transparent 70%)' }} />

        <div className="relative w-full px-6 md:px-10 lg:px-12 pt-28 pb-24">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-white/50 mb-8">
            <Link href="/" className="hover:text-white transition-colors">{copy('home', 'Home')}</Link>
            <span>/</span>
            <Link href="/admissions" className="hover:text-white transition-colors">{copy('admissions2', 'Admissions')}</Link>
            <span>/</span>
            <span className="text-white/80">{copy('bCategory2', 'B-Category')}</span>
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-white/80 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />{copy('managementQuota', 'Management Quota')}</span>

          <h1 className="font-sans font-black text-white leading-[1.02] tracking-tight"
            style={{ fontSize: 'clamp(2.8rem,5.5vw,5rem)' }}>{copy('bCategory', 'B-Category')}<br />
            <span className="font-display italic font-medium" style={{ color: '#ffb27a' }}>{copy('admissions', 'Admissions')}</span>
          </h1>

          <p className="mt-6 text-white/75 text-[1.06rem] leading-relaxed max-w-[520px]">
            {d.heroText}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={d.contactAdmissionsLink}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-foreground font-bold text-sm hover:bg-warm-light transition-all hover:scale-105"
            >{copy('contactAdmissions', 'Contact Admissions')}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link
              href={d.viewFeeStructureLink}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-all"
            >{copy('viewFeeStructure', 'View Fee Structure')}</Link>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60 C360 0 1080 0 1440 60 L1440 60 L0 60Z" fill="#faf7f0"/>
          </svg>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ background: '#faf7f0' }} className="py-10 md:py-14">
        <div className="w-full px-6 md:px-10 lg:px-12">

          {/* Full-width image */}
          <div className="rounded-3xl overflow-hidden shadow-card-strong mb-8 md:mb-16"
            style={{ maxHeight: 600, position: 'relative' }}>
            <Image
              src={d.image}
              alt={d.imageAlt}
              width={1280}
              height={600}
              className="w-full object-cover"
              style={{ objectPosition: 'center' }}
              priority
            />
          </div>

          {/* Info grid */}
          <div className="grid md:grid-cols-2 gap-5 md:gap-8 mb-8 md:mb-16">
            {d.infoCards.map(({ title, body }, i) => (
              <div key={i}
                className="bg-white rounded-2xl p-5 md:p-8"
                style={{ border: '1.5px solid #e4e0d7' }}>
                <h3 className="font-sans font-black text-[1rem] md:text-[1.15rem] mb-3" style={{ color: '#0f0f0f' }}>{title}</h3>
                <p className="text-[0.95rem] leading-relaxed" style={{ color: '#6a6a64' }}>{body}</p>
              </div>
            ))}
          </div>

          {/* CTA strip */}
          <div className="rounded-2xl px-6 py-6 md:px-10 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-6"
            style={{ background: '#01741f' }}>
            <div>
              <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-white/60 mb-1">{copy('limitedSeatsAvailable', 'Limited seats available')}</p>
              <h3 className="font-sans font-black text-white text-[1.2rem] md:text-[1.5rem] leading-snug">{copy('readyToJoinMlrit', 'Ready to join MLRIT?')}</h3>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href={d.getInTouchLink}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-foreground font-bold text-sm hover:bg-warm-light transition-all"
              >{copy('getInTouch', 'Get in Touch')}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
