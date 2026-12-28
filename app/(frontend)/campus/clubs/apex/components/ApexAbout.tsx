'use client';

import { useRef, useMemo, useEffect } from 'react';
import {
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import type { APEX } from '@/lib/content/pages/clubs-data-pages';

type Content = typeof APEX;

const APEX_RED = '#D80000';

const DIM  = 'rgba(255,255,255,0.18)';
const FULL = 'rgba(255,255,255,1.00)';

const REVEAL_START = 0.04;
const REVEAL_END   = 0.92;
const SPAN         = REVEAL_END - REVEAL_START;
const WINDOW       = 0.018;

export default function ApexAbout({ content }: { content: Content }) {
  const sectionRef   = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const factsRef     = useRef<HTMLDivElement>(null);
  const reduced      = !!useReducedMotion();

  const { aboutText } = content;

  // Per-character metadata: index in the flat string → scroll thresholds
  // Spaces are included as plain chars so natural text flow is preserved
  const chars = useMemo(() => {
    const totalNonSpace = aboutText.replace(/ /g, '').length;
    let nonSpaceIdx = 0;
    return Array.from(aboutText).map((ch) => {
      if (ch === ' ') return { ch, start: 0, end: 0, isSpace: true };
      const t     = nonSpaceIdx / (totalNonSpace - 1);
      const start = REVEAL_START + t * (SPAN - WINDOW);
      nonSpaceIdx++;
      return { ch, start, end: start + WINDOW, isSpace: false };
    });
  }, [aboutText]);

  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target:  sectionRef,
    offset:  ['start start', 'end end'],
  });
  // Near-critically damped — tracks scroll closely instead of trailing/crawling to catch up.
  const smooth = useSpring(scrollYProgress, { stiffness: 300, damping: 30 });

  // Initialise
  useEffect(() => {
    spanRefs.current.forEach((el) => {
      if (!el) return;
      el.style.color = reduced ? FULL : DIM;
      (el.style as CSSStyleDeclaration & { webkitTextStroke: string }).webkitTextStroke = '0px transparent';
      el.style.textShadow = 'none';
    });
  }, [reduced]);

  // Single listener — direct DOM writes, zero React re-renders per frame
  useMotionValueEvent(smooth, 'change', (progress) => {
    // Eyebrow header
    const hdr = containerRef.current?.querySelector<HTMLElement>('.apex-about-hdr');
    if (hdr) {
      const o = Math.min(1, progress / 0.04);
      hdr.style.opacity   = String(o);
      hdr.style.transform = `translateY(${12 - o * 12}px)`;
    }

    // Char colour reveal + club-coloured stroke that fades in as char reveals
    if (!reduced) {
      spanRefs.current.forEach((el, i) => {
        if (!el) return;
        const { start, end, isSpace } = chars[i];
        if (isSpace) return;
        const t     = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        const alpha = 0.18 + t * 0.82;
        el.style.color = `rgba(255,255,255,${alpha.toFixed(3)})`;
        // Stroke: 0px when dim, peaks at 0.4px when fully revealed
        const strokeW = (t * 0.4).toFixed(3);
        (el.style as CSSStyleDeclaration & { webkitTextStroke: string }).webkitTextStroke =
          `${strokeW}px ${APEX_RED}`;
        // Sporty glow — tight inner bloom + wide outer halo, both scale with reveal
        const a1 = Math.round(t * 178).toString(16).padStart(2, '0');
        const a2 = Math.round(t * 89).toString(16).padStart(2, '0');
        el.style.textShadow = t > 0.05
          ? `0 0 8px ${APEX_RED}${a1}, 0 0 28px ${APEX_RED}${a2}`
          : 'none';
      });
    }

    // Facts
    const f = factsRef.current;
    if (f) {
      const o = Math.max(0, Math.min(1, (progress - 0.82) / 0.11));
      f.style.opacity   = String(o);
      f.style.transform = `translateY(${16 - o * 16}px)`;
    }
  });

  return (
    <section
      ref={sectionRef}
      className="relative z-10"
      style={{ height: '220vh' }}
      aria-label="What is APEX?"
    >
      <div
        ref={containerRef}
        className="sticky top-0 flex items-center justify-center min-h-screen overflow-hidden px-6 py-20"
      >
        <div className="max-w-[860px] w-full mx-auto">

          {/* Eyebrow */}
          <div
            className="apex-about-hdr flex items-center gap-3 mb-8"
            style={{ opacity: 0, transform: 'translateY(12px)', willChange: 'opacity, transform' }}
          >
            <span aria-hidden className="h-px w-6" style={{ backgroundColor: APEX_RED }} />
            <span className="font-mono text-[0.68rem] font-bold tracking-[0.3em] uppercase" style={{ color: APEX_RED }}>
              {content.aboutHeading}
            </span>
          </div>

          {/* Paragraph — renders as a single flowing block of text.
              Each character is a plain inline <span>; spaces are literal text nodes.
              The browser wraps the line naturally, identical to a normal paragraph. */}
          <p
            className="font-sans font-semibold leading-[1.75]"
            style={{ fontSize: 'clamp(1.05rem, 2vw, 1.5rem)' }}
            aria-label={aboutText}
          >
            {chars.map((c, i) =>
              c.isSpace ? (
                // Plain text space — preserves word spacing and natural wrapping
                <span key={i} aria-hidden="true"> </span>
              ) : (
                <span
                  key={i}
                  ref={el => { spanRefs.current[i] = el; }}
                  aria-hidden="true"
                  style={{ color: reduced ? FULL : DIM, willChange: 'color' }}
                >
                  {c.ch}
                </span>
              )
            )}
          </p>

          {/* Facts grid */}
          <div
            ref={factsRef}
            className="mt-14 border-t border-white/10 pt-8 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8"
            style={{ opacity: 0, transform: 'translateY(16px)', willChange: 'opacity, transform' }}
          >
            {content.facts.map(({ label, value }, i) => (
              <div key={i}>
                <div className="font-mono text-[0.6rem] font-bold tracking-[0.22em] uppercase text-white/30">{label}</div>
                <div className="mt-1.5 text-white/80 text-[0.9rem] leading-snug">{value}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
