'use client';

import LazyVideo from '@/components/LazyVideo';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useInView,
} from 'framer-motion';
import type { WHY_MLRIT } from '@/lib/content/pages/admissions-data-why';

type Data = typeof WHY_MLRIT;

const EASE = [0.22, 1, 0.36, 1] as const;
const SP   = { stiffness: 110, damping: 26, mass: 0.7 } as const;

const ArrowSVG = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true"
    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
    <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const isExternal = (href: string) => /^https?:/i.test(href);

function ArrowLink({ href, children, dark = false }: {
  href: string; children: React.ReactNode; dark?: boolean;
}) {
  const cls = dark
    ? 'text-white/90 hover:text-white border-white/30 hover:border-white'
    : 'text-foreground hover:text-primary border-border hover:border-primary';
  const look = `group inline-flex items-center gap-2 text-[0.85rem] font-bold font-sans tracking-wide border-b pb-0.5 transition-colors duration-200 ${cls}`;
  if (isExternal(href)) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={look}>{children}<ArrowSVG /></a>;
  }
  return (
    <Link href={href}>
      <span className={look}>
        {children}<ArrowSVG />
      </span>
    </Link>
  );
}

function Reveal({ children, className, delay = 0, preset = 'up', duration = 0.72 }: {
  children: React.ReactNode; className?: string; delay?: number;
  preset?: 'up' | 'right' | 'left' | 'fade' | 'scale'; duration?: number;
}) {
  const reduced = useReducedMotion();
  const hidden = {
    opacity: 0,
    y:     preset === 'up'    ? 32 : 0,
    x:     preset === 'right' ? -28 : preset === 'left' ? 28 : 0,
    scale: preset === 'scale' ? 0.94 : 1,
  };
  const show = { opacity: 1, y: 0, x: 0, scale: 1 };
  return (
    <motion.div className={className}
      initial={reduced ? show : hidden} whileInView={show}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function StaggerGroup({ children, className, stagger = 0.08, delayChildren = 0.05 }: {
  children: React.ReactNode; className?: string; stagger?: number; delayChildren?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial="hidden" whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren } } }}>
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className}
      variants={{
        hidden: { opacity: 0, y: reduced ? 0 : 24 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
      }}>
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || reduced) { setVal(to); return; }
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const prog  = Math.min((ts - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      setVal(prog < 1 ? Math.floor(eased * to) : to);
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to, reduced]);

  // Saved text is trimmed, so the space in "58 LPA" is added here.
  return <span ref={ref}>{val}{/^[a-z]/i.test(suffix) ? ` ${suffix}` : suffix}</span>;
}

function SectionLabel({ n, label, dark = false }: { n: string; label: string; dark?: boolean }) {
  return (
    <span className={`font-mono text-[0.68rem] tracking-[0.22em] uppercase font-bold ${dark ? 'text-white/50' : 'text-secondary'}`}>
      {n} — {label}
    </span>
  );
}

function ImageReveal({ src, alt, className, delay = 0 }: {
  src: string; alt: string; className?: string; delay?: number;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover transition-opacity ease-out-quart"
        style={{ opacity: loaded ? 1 : 0, transitionDuration: '700ms', transitionDelay: `${delay}s` }}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        ref={(el) => { if (el?.complete) setLoaded(true); }}
      />
    </div>
  );
}

// ── Shared mosaic cell used by Facilities ──────────────────────────────────────
function MosaicCell({ image, title, sub, delay }: { image: string; title: string; sub: string; delay: number }) {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-card-soft" style={{ height: 'clamp(150px, 17vw, 230px)' }}>
      {image && <ImageReveal src={image} alt={title} delay={delay} className="absolute inset-0 w-full h-full" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-3 right-3">
        <p className="font-sans font-bold text-white text-[0.78rem] leading-tight truncate">{title}</p>
        <p className="font-mono text-[0.58rem] text-white/60 tracking-wide mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

// ─── 1. GREEN CAMPUS ─────────────────────────────────────────────────────────

function GreenCampusStory({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y     = useSpring(useTransform(scrollYProgress, [0, 1], ['-7%', '7%']), SP);
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 0.97]), SP);

  return (
    <section ref={ref} className="relative bg-[#f7f5f0] overflow-hidden" aria-label="Green Campus">
      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 font-sans font-black leading-none text-[#e8e3da] select-none"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, zIndex: 0 }}>01</div>

      <div className="relative z-10 w-full px-4 md:px-10 lg:px-12 pt-10 md:pt-28">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

          <div className="lg:w-[44%] shrink-0">
            <Reveal><SectionLabel n="01" label={data.campusLabel} /></Reveal>
            <Reveal delay={0.07}>
              <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.92] text-foreground">
                {data.campusTitle} <span className="font-display italic font-medium text-secondary">{data.campusTitleItalic}</span><br />{data.campusTitleSecondLine}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 md:mt-6 text-muted text-[0.97rem] leading-relaxed max-w-[42ch]">
                {data.campusText}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-5 md:mt-8"><ArrowLink href={data.campusButtonLink}>{data.campusButton}</ArrowLink></div>
            </Reveal>
            <StaggerGroup className="mt-6 md:mt-10 flex flex-wrap gap-3" delayChildren={0.25} stagger={0.1}>
              {data.campusStats.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="bg-white border border-border rounded-2xl px-4 py-3 md:px-5 md:py-4 shadow-card-soft">
                    <div className="font-sans font-black tracking-tighter-2 text-[1.5rem] leading-none text-secondary">
                      <Counter to={s.number} suffix={s.suffix} />
                      {s.unit && <span className="text-[0.72rem] font-bold ml-1 text-secondary/65">{s.unit}</span>}
                    </div>
                    <div className="mt-1.5 font-mono text-[0.6rem] tracking-wide text-muted">{s.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div className="flex-1 relative w-full">
            <motion.div className="relative w-full rounded-3xl overflow-hidden shadow-card-strong"
              style={{ height: 'clamp(260px, 52vw, 640px)', y: reduced ? 0 : y, scale: reduced ? 1 : scale }}>
              <ImageReveal src={data.campusImage} alt={data.campusImageAlt}
                className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="font-mono text-[0.62rem] text-white/80 tracking-widest uppercase bg-black/35 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {data.campusImageCaption}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-hidden" style={{ height: 'clamp(100px, 14vw, 170px)' }}>
        {data.campusGallery.map((src, i) => (
          <motion.div key={i} className="flex-1 min-w-0 overflow-hidden"
            initial={reduced ? {} : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 * i, ease: EASE }}>
            <img src={src} alt="" aria-hidden="true"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── 2. PLACEMENTS ───────────────────────────────────────────────────────────

function PlacementStory({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const textY          = useSpring(useTransform(scrollYProgress, [0, 1], ['5%', '-5%']), SP);
  const overlayOpacity = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.35, 0.55]), SP);

  return (
    <section ref={ref} className="relative bg-foreground overflow-hidden" aria-label="Placements that secure futures">
      <div className="absolute inset-0 z-0">
        {!reduced && (
          <LazyVideo src={data.placementsVideo} muted loop playsInline
            className="w-full h-full object-cover" aria-hidden="true" />
        )}
        <motion.div className="absolute inset-0 bg-foreground"
          style={{ opacity: reduced ? 0.88 : overlayOpacity }} />
      </div>

      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 font-sans font-black leading-none select-none"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, color: 'rgba(255,255,255,0.025)', zIndex: 1 }}>02</div>

      <div className="relative z-10 py-12 md:py-32 w-full px-4 md:px-10 lg:px-12">
        <motion.div className="relative z-10" style={{ y: reduced ? 0 : textY }}>
          <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-20 items-center">

            <div className="lg:w-[50%] shrink-0">
              <Reveal><SectionLabel n="02" label={data.placementsLabel} dark /></Reveal>
              <Reveal delay={0.07}>
                <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.92] text-white">
                  {data.placementsTitle} <span className="font-display italic font-medium text-primary">{data.placementsTitleItalic}</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-4 md:mt-6 text-white/60 text-[0.97rem] leading-relaxed max-w-[42ch]">
                  {data.placementsText}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-5 md:mt-8"><ArrowLink href={data.placementsButtonLink} dark>{data.placementsButton}</ArrowLink></div>
              </Reveal>
              <StaggerGroup className="mt-6 md:mt-10 grid grid-cols-3 gap-3" delayChildren={0.3} stagger={0.1}>
                {data.placementsStats.map((s, i) => (
                  <StaggerItem key={i}>
                    <div className="bg-white/[0.07] border border-white/10 rounded-2xl p-4 text-center">
                      <div className="font-sans font-black tracking-tighter-2 text-[1.35rem] leading-none text-primary">
                        <Counter to={s.number} suffix={s.suffix} />
                      </div>
                      <div className="mt-2 font-mono text-[0.58rem] tracking-wide text-white/40 leading-tight">{s.label}</div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <Reveal preset="right" delay={0.1} className="flex-1 w-full">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5 md:p-10">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-white/35 mb-6">{data.placementsTableTitle}</p>
                <div className="space-y-3 md:space-y-5">
                  {data.placementsRows.map((r, i) => (
                    <motion.div key={i}
                      className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.08] last:border-0"
                      initial={reduced ? {} : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.35 + i * 0.07, ease: EASE }}>
                      <div>
                        <div className="font-sans font-bold text-white text-[0.88rem] leading-tight">{r.company}</div>
                        <div className="font-mono text-[0.6rem] text-white/40 tracking-wide mt-0.5">{r.role}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-sans font-black text-primary text-[0.95rem]">{r.packageAmount}</div>
                        <div className="font-mono text-[0.58rem] text-white/35">{r.offers}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-8 md:mt-14 pt-6 md:pt-10 border-t border-white/10">
              <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-white/25 mb-6 text-center">
                {data.placementsLogosTitle}
              </p>
              <StaggerGroup className="flex flex-wrap gap-3 justify-center" stagger={0.04} delayChildren={0.05}>
                {data.placementsLogos.map((src, i) => (
                  <StaggerItem key={i}>
                    <div className="h-11 w-20 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center p-2">
                      <img src={src} alt="" aria-hidden="true"
                        className="max-h-full max-w-full object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                        loading="lazy" />
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 3. STUDENT SAFETY ───────────────────────────────────────────────────────

const CHECK_GREEN = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
    <circle cx="8" cy="8" r="7" stroke="#01741f" strokeWidth="1.5"/>
    <path d="M5 8l2 2 4-4" stroke="#01741f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CHECK_ORANGE = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
    <circle cx="8" cy="8" r="7" stroke="#e85d04" strokeWidth="1.5"/>
    <path d="M5 8l2 2 4-4" stroke="#e85d04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function PolicyCard({ color, eyebrow, title, icon, body, items, check, footer }: {
  color: string; eyebrow: string; title: string; icon: React.ReactNode;
  body: string; items: string[]; check: React.ReactNode; footer: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-3xl border border-border shadow-card-soft overflow-hidden h-full flex flex-col">
      <div className={`${color} px-5 py-5 md:px-8 md:py-7`}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">{icon}</div>
          <div>
            <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-white/70 font-bold">{eyebrow}</p>
            <h3 className="mt-1 font-sans font-black tracking-tighter-2 text-[1.4rem] text-white leading-tight">{title}</h3>
          </div>
        </div>
      </div>
      <div className="px-5 py-5 md:px-8 md:py-7 flex-1 flex flex-col">
        <p className="text-muted text-[0.93rem] leading-relaxed">{body}</p>
        <StaggerGroup className="mt-5 space-y-3" stagger={0.07} delayChildren={0.1}>
          {items.map((item, i) => (
            <StaggerItem key={i}>
              <div className="flex items-start gap-3 text-[0.87rem] text-foreground">{check}{item}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-auto pt-5 md:pt-7">{footer}</div>
      </div>
    </div>
  );
}

const SAFETY_STYLES = [
  {
    color: 'bg-secondary',
    check: CHECK_GREEN,
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M11 2L13.5 8H20L14.5 12L16.5 18L11 14.5L5.5 18L7.5 12L2 8H8.5L11 2Z" fill="white"/></svg>,
  },
  {
    color: 'bg-primary',
    check: CHECK_ORANGE,
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="8" r="4" stroke="white" strokeWidth="1.8"/><path d="M5 19c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  },
];

function StudentSafetyStory({ data }: { data: Data }) {
  return (
    <section className="relative bg-[#f1f8f4] overflow-hidden py-6 md:py-14" aria-label="Student safety and support">
      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 font-sans font-black leading-none text-[#d4ead9] select-none"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, zIndex: 0 }}>03</div>

      <div className="relative z-10 w-full px-4 md:px-10 lg:px-12">
        <Reveal><SectionLabel n="03" label={data.safetyLabel} /></Reveal>
        <Reveal delay={0.07}>
          <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[0.95] text-foreground max-w-[16ch]">
            {data.safetyTitle}{' '}
            <span className="font-display italic font-medium text-secondary">{data.safetyTitleItalic}</span>
          </h2>
        </Reveal>

        <div className="mt-8 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
          {data.safetyCards.map((card, i) => {
            const links = card.links.filter((l) => l.link).map((l, j) => <ArrowLink key={j} href={l.link}>{l.label}</ArrowLink>);
            return (
              <Reveal key={i} delay={0.1 + i * 0.08} preset="scale">
                <PolicyCard
                  {...SAFETY_STYLES[i % SAFETY_STYLES.length]}
                  eyebrow={card.eyebrow}
                  title={card.title}
                  body={card.body}
                  items={card.points}
                  footer={links.length > 1 ? <div className="flex flex-wrap gap-6">{links}</div> : links}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.25} preset="up">
          <div className="mt-6 md:mt-10 bg-white rounded-3xl border border-border shadow-card-soft overflow-hidden">
            <div className="flex flex-col lg:flex-row items-stretch">
              <div className="lg:w-[280px] xl:w-[320px] shrink-0 bg-[#1a1a2e] flex items-center justify-center p-6">
                <img src={data.posterImage}
                  alt={data.posterImageAlt}
                  className="w-full rounded-xl shadow-card-strong object-contain"
                  loading="lazy" style={{ maxHeight: '400px' }} />
              </div>
              <div className="flex-1 p-5 md:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-secondary font-bold mb-3">{data.posterLabel}</p>
                  <h3 className="font-sans font-black tracking-tighter-2 text-[1.5rem] leading-tight text-foreground">{data.posterTitle}</h3>
                  <p className="mt-4 text-muted text-[0.93rem] leading-relaxed max-w-[50ch]">
                    {data.posterText}
                  </p>
                  <StaggerGroup className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-4 md:gap-6" stagger={0.08} delayChildren={0.1}>
                    {data.posterFacts.map((h, i) => (
                      <StaggerItem key={i}>
                        <div className="font-mono text-[0.6rem] tracking-widest uppercase text-muted mb-1">{h.label}</div>
                        <div className="font-sans font-black text-[1rem] tracking-tighter-2 text-foreground">{h.value}</div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
                <div className="mt-5 md:mt-8 pt-5 md:pt-7 border-t border-border">
                  <ArrowLink href={data.posterButtonLink}>{data.posterButton}</ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── 4. INNOVATION & RESEARCH ────────────────────────────────────────────────

function InnovationResearchStory({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useSpring(useTransform(scrollYProgress, [0, 1], ['-7%', '7%']), SP);
  const bgY  = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '-4%']), SP);

  return (
    <section ref={ref} className="relative bg-[#0c0c0e] overflow-hidden py-6 md:py-14" aria-label="Innovation and research">
      <motion.div className="absolute inset-0 opacity-[0.10]" style={{ y: reduced ? 0 : bgY }} aria-hidden="true">
        <div className="grid grid-cols-4 h-full">
          {[data.innovationImage, ...data.innovationGallery].map((src, i) => (
            <div key={i} className="overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </motion.div>

      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 font-sans font-black leading-none select-none"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, color: 'rgba(255,255,255,0.02)', zIndex: 1 }}>04</div>

      <div className="relative z-10 w-full px-4 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center">
          <div className="flex-1">
            <motion.div className="relative rounded-3xl overflow-hidden shadow-card-strong"
              style={{ height: 'clamp(220px, 40vw, 500px)', y: reduced ? 0 : imgY }}>
              <ImageReveal src={data.innovationImage}
                alt={data.innovationImageAlt}
                className="absolute inset-0 w-full h-full" delay={0.1} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-[0.6rem] text-white/80 tracking-widest uppercase bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {data.innovationImageCaption}
                </span>
              </div>
            </motion.div>
            <StaggerGroup className="mt-3 grid grid-cols-3 gap-3" stagger={0.08} delayChildren={0.15}>
              {data.innovationGallery.map((src, i) => (
                <StaggerItem key={i}>
                  <div className="rounded-2xl overflow-hidden" style={{ height: 'clamp(80px, 9vw, 115px)' }}>
                    <img src={src} alt="" aria-hidden="true"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div className="lg:w-[44%] shrink-0">
            <Reveal><SectionLabel n="04" label={data.innovationLabel} dark /></Reveal>
            <Reveal delay={0.07}>
              <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.93] text-white">
                {data.innovationTitle}{' '}
                <span className="font-display italic font-medium text-primary">{data.innovationTitleItalic}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 md:mt-6 text-white/55 text-[0.97rem] leading-relaxed max-w-[42ch]">
                {data.innovationText}
              </p>
            </Reveal>
            <StaggerGroup className="mt-5 md:mt-8 flex flex-wrap gap-3" delayChildren={0.25} stagger={0.09}>
              {data.innovationStats.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="bg-white/[0.06] border border-white/10 rounded-2xl px-4 py-3 md:px-5 md:py-4">
                    <div className="font-sans font-black tracking-tighter-2 text-[1.4rem] leading-none text-primary">
                      <Counter to={s.number} suffix={s.suffix} />
                    </div>
                    <div className="mt-1.5 font-mono text-[0.6rem] tracking-wide text-white/70 leading-tight">{s.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal delay={0.32}>
              <div className="mt-6 md:mt-10 flex flex-wrap gap-4 md:gap-6">
                {data.innovationLinks.map((l, i) => <ArrowLink key={i} href={l.link} dark>{l.label}</ArrowLink>)}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 5. FACILITIES ───────────────────────────────────────────────────────────

function FacilitiesStory({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const col1Y = useSpring(useTransform(scrollYProgress, [0, 1], ['-6%', '6%']), SP);
  const col2Y = useSpring(useTransform(scrollYProgress, [0, 1], ['6%', '-6%']), SP);

  const half = Math.ceil(data.facilitiesCards.length / 2);

  return (
    <section ref={ref} className="relative bg-[#faf7f0] overflow-hidden py-6 md:py-14" aria-label="Facilities and amenities">
      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 font-sans font-black leading-none text-[#e5dfd5] select-none"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, zIndex: 0 }}>05</div>

      <div className="relative z-10 w-full px-4 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">
          <div className="lg:w-[36%] shrink-0 lg:sticky lg:top-32">
            <Reveal><SectionLabel n="05" label={data.facilitiesLabel} /></Reveal>
            <Reveal delay={0.07}>
              <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[0.95] text-foreground">
                {data.facilitiesTitle}{' '}
                <span className="font-display italic font-medium text-secondary">{data.facilitiesTitleItalic}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 md:mt-6 text-muted text-[0.97rem] leading-relaxed max-w-[40ch]">
                {data.facilitiesText}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-5 md:mt-8"><ArrowLink href={data.facilitiesButtonLink}>{data.facilitiesButton}</ArrowLink></div>
            </Reveal>
            <StaggerGroup className="mt-6 md:mt-10 space-y-2" stagger={0.06} delayChildren={0.25}>
              {data.facilitiesPoints.map((f, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-center gap-3 text-[0.88rem] text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />{f}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <div className="flex-1 min-w-0 w-full grid grid-cols-2 gap-3 md:gap-4">
            <motion.div className="flex flex-col gap-3 md:gap-4" style={{ y: reduced ? 0 : col1Y }}>
              {data.facilitiesCards.slice(0, half).map((item, i) => (
                <MosaicCell key={i} {...item} delay={0.08 * i} />
              ))}
            </motion.div>
            <motion.div className="flex flex-col gap-3 md:gap-4 mt-10" style={{ y: reduced ? 0 : col2Y }}>
              {data.facilitiesCards.slice(half).map((item, i) => (
                <MosaicCell key={i} {...item} delay={0.12 + 0.08 * i} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 6. STUDENT CLUBS ────────────────────────────────────────────────────────

function StudentCommunitiesStory({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const col1Y = useSpring(useTransform(scrollYProgress, [0, 1], ['-5%', '5%']), SP);
  const col2Y = useSpring(useTransform(scrollYProgress, [0, 1], ['5%', '-5%']), SP);
  const col3Y = useSpring(useTransform(scrollYProgress, [0, 1], ['-3%', '3%']), SP);

  const columns = [
    { y: col1Y, mt: '',     heights: ['clamp(160px,18vw,240px)', 'clamp(110px,12vw,160px)'] },
    { y: col2Y, mt: 'mt-8', heights: ['clamp(110px,12vw,160px)', 'clamp(160px,18vw,240px)'] },
    { y: col3Y, mt: 'mt-4', heights: ['clamp(130px,15vw,200px)', 'clamp(130px,15vw,200px)'] },
  ];

  return (
    <section ref={ref} className="relative bg-foreground overflow-hidden py-6 md:py-14" aria-label="Student clubs and communities">
      <div aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 font-sans font-black leading-none select-none z-[1]"
        style={{ fontSize: 'clamp(110px, 26vw, 320px)', lineHeight: 0.82, color: 'rgba(255,255,255,0.025)' }}>06</div>

      <div className="relative z-10 w-full px-4 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-start">

          <div className="lg:w-[40%] shrink-0 lg:sticky lg:top-32">
            <Reveal><SectionLabel n="06" label={data.clubsLabel} dark /></Reveal>
            <Reveal delay={0.07}>
              <h2 className="mt-4 font-sans font-black tracking-tighter-2 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.93] text-white">
                {data.clubsTitle} <span className="font-display italic font-medium text-primary">{data.clubsTitleItalic}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 md:mt-6 text-white/55 text-[0.97rem] leading-relaxed max-w-[40ch]">
                {data.clubsText}
              </p>
            </Reveal>
            <StaggerGroup className="mt-5 md:mt-8 flex gap-4" stagger={0.1} delayChildren={0.2}>
              {data.clubsStats.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="bg-white/[0.07] border border-white/10 rounded-2xl px-4 py-3 md:px-5 md:py-4">
                    <div className="font-sans font-black tracking-tighter-2 text-[1.8rem] leading-none text-primary">
                      <Counter to={s.number} suffix={s.suffix} />
                    </div>
                    <div className="mt-1.5 font-mono text-[0.6rem] tracking-wide text-white/40">{s.label}</div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal delay={0.25}>
              <div className="mt-5 md:mt-8">
                <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-white/30 mb-4">{data.clubsListTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {data.clubsList.map((c, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-white/65 font-mono text-[0.65rem] tracking-wide">{c}</span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-6 md:mt-10"><ArrowLink href={data.clubsButtonLink} dark>{data.clubsButton}</ArrowLink></div>
            </Reveal>
          </div>

          <div className="flex-1 min-w-0 grid grid-cols-3 gap-2.5">
            {columns.map(({ y, mt, heights }, col) => (
              <motion.div key={col} className={`flex flex-col gap-2.5 ${mt}`} style={{ y: reduced ? 0 : y }}>
                {data.clubsPhotos.filter((p, i) => p.image && i % columns.length === col).map((p, i) => (
                  <div key={i} className="relative rounded-2xl overflow-hidden" style={{ height: heights[i % heights.length] }}>
                    <img src={p.image} alt={p.description}
                      className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 7. CLOSING ──────────────────────────────────────────────────────────────

function WhyMLRITClosing({ data }: { data: Data }) {
  return (
    <section className="relative bg-green-hero py-14 md:py-32 overflow-hidden" aria-label="Admissions invitation">
      <div className="relative z-10 max-w-[800px] mx-auto px-4 md:px-12 text-center">
        <Reveal>
          <p className="font-mono text-[0.68rem] tracking-[0.22em] uppercase text-white/50 font-bold mb-6">
            {data.closingLabel}
          </p>
          <p className="font-sans font-black tracking-tighter-2 text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.05] text-white max-w-[18ch] mx-auto">
            {data.closingTitle}{' '}
            <span className="font-display italic font-medium" style={{ color: '#f5c842' }}>{data.closingTitleItalic}</span>
          </p>
          <p className="mt-6 text-white/60 text-[1rem] max-w-[46ch] mx-auto leading-relaxed">
            {data.closingText}
          </p>
          <StaggerGroup className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8" stagger={0.1} delayChildren={0.15}>
            {data.closingLinks.map(({ link: href, label }, i) => (
              <StaggerItem key={i}>
                {i > 0 && <span className="text-white/25 hidden sm:block" aria-hidden="true">·</span>}
                {isExternal(href) ? (
                  <a href={href} target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[1rem] font-black font-sans text-white tracking-wide">
                    <span className={`border-b-2 pb-0.5 transition-colors ${i === 0 ? 'border-white/45 group-hover:border-white' : 'border-white/20 group-hover:border-white/55'}`}>{label}</span>
                    <ArrowSVG size={18} />
                  </a>
                ) : (
                  <Link href={href}
                    className="group inline-flex items-center gap-2.5 text-[1rem] font-black font-sans text-white/65 hover:text-white tracking-wide transition-colors">
                    <span className="border-b-2 border-white/20 pb-0.5 group-hover:border-white/55 transition-colors">{label}</span>
                    <ArrowSVG size={18} />
                  </Link>
                )}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function WhyMLRITSections({ data }: { data: Data }) {
  return (
    <main id="why-mlrit-content">
      <GreenCampusStory data={data} />
      <PlacementStory data={data} />
      <StudentSafetyStory data={data} />
      <InnovationResearchStory data={data} />
      <FacilitiesStory data={data} />
      <StudentCommunitiesStory data={data} />
      <WhyMLRITClosing data={data} />
    </main>
  );
}
