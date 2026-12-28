'use client';

import { useEffect, useRef } from 'react';
import type { CAME } from '@/lib/content/pages/clubs-data-pages';

type Content = typeof CAME;

const VANTA      = '#0a0705';
const FROST      = '#f2f5f7';
const PARALLAX   = 9;     // image travels 0% → -9% vertically across the section
const FADE_START = 0.65;  // bar starts fading at 65% through each section

// One backdrop per item, repeated when there are more items than backdrops.
const GRADIENTS = [
  'linear-gradient(155deg,#023d10 0%,#01741f 55%,#0a3d1f 100%)',
  'linear-gradient(155deg,#3a1a00 0%,#c2410c 55%,#3a1a00 100%)',
  'linear-gradient(155deg,#2d1a00 0%,#92400e 55%,#451a03 100%)',
  'linear-gradient(155deg,#0b1f3d 0%,#1e3a5f 55%,#14294a 100%)',
  'linear-gradient(155deg,#3a1503 0%,#b45309 55%,#7a3706 100%)',
  'linear-gradient(155deg,#1a0b3d 0%,#6b3fa0 55%,#3a1f5f 100%)',
];

type LenisScrollArg = { scroll: number };
type LenisInstance  = {
  on:  (event: string, cb: (s: LenisScrollArg) => void) => void;
  off: (event: string, cb: (s: LenisScrollArg) => void) => void;
};

export default function CameCollectionGallery({ content }: { content: Content }) {
  const items = content.collection;
  const total = items.length;
  const containerRef = useRef<HTMLDivElement>(null);
  // Refs to the animated elements inside each section
  const mediaRefs    = useRef<(HTMLElement | null)[]>([]);
  const barRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const leftColRefs  = useRef<(HTMLDivElement | null)[]>([]);

  // 2-second dwell before video plays; cancelled on section change
  const dwellTimers = useRef<(ReturnType<typeof setTimeout> | null)[]>(Array(total).fill(null));
  const lastActive  = useRef(-1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function stopVideo(i: number) {
      const el = mediaRefs.current[i];
      if (!(el instanceof HTMLVideoElement)) return;
      if (dwellTimers.current[i]) { clearTimeout(dwellTimers.current[i]!); dwellTimers.current[i] = null; }
      el.pause();
      el.currentTime = 0;
    }

    function startDwell(i: number) {
      if (dwellTimers.current[i]) return;
      dwellTimers.current[i] = setTimeout(() => {
        dwellTimers.current[i] = null;
        const el = mediaRefs.current[i];
        if (el instanceof HTMLVideoElement) el.play().catch(() => {});
      }, 2000);
    }

    function onScroll({ scroll }: LenisScrollArg) {
      const top      = container!.offsetTop;
      const height   = container!.offsetHeight;
      const progress = Math.max(0, Math.min(1, (scroll - top) / height));
      const activeIdx = Math.min(total - 1, Math.floor(progress * total));

      // Section change → video dwell logic
      if (activeIdx !== lastActive.current) {
        if (lastActive.current >= 0) stopVideo(lastActive.current);
        lastActive.current = activeIdx;
        startDwell(activeIdx);
      }

      for (let i = 0; i < total; i++) {
        const media = mediaRefs.current[i];
        const bar   = barRefs.current[i];
        const label = labelRefs.current[i];
        if (!media || !bar || !label) continue;

        // sectionProgress 0→1 for this section
        const sp = Math.max(0, Math.min(1, progress * total - i));

        // Parallax: image/video goes 0% → -PARALLAX% linearly
        const yPct = -(sp * PARALLAX);
        media.style.transform = `translate3d(0px,${yPct.toFixed(3)}%,0px)`;

        // Label X: starts off-screen right (+labelWidth), slides left through 0, exits left (-labelWidth)
        const labelW    = label.offsetWidth || 808;
        const rawX      = labelW * (1 - 2 * sp);
        // Clamp: label's left edge must stay ≥2px right of the left column's right edge
        const leftCol   = leftColRefs.current[i];
        const minX      = leftCol
          ? leftCol.offsetLeft + leftCol.offsetWidth + 2 - label.offsetLeft
          : -labelW;
        const labelX    = Math.max(minX, rawX);
        label.style.transform = `translate3d(${labelX.toFixed(2)}px,0px,0px)`;

        // Bar opacity: 1 through most of section, fades out in final (1-FADE_START) fraction
        const opacity = sp < FADE_START ? 1 : Math.max(0, 1 - (sp - FADE_START) / (1 - FADE_START));
        bar.style.opacity = opacity.toFixed(4);
      }
    }

    function handleNative() { onScroll({ scroll: window.scrollY }); }

    const lenis = (window as unknown as { __lenisInstance?: LenisInstance }).__lenisInstance;
    if (lenis?.on) {
      lenis.on('scroll', onScroll);
    } else {
      window.addEventListener('scroll', handleNative, { passive: true });
    }
    handleNative();

    return () => {
      if (lenis?.off) lenis.off('scroll', onScroll);
      window.removeEventListener('scroll', handleNative);
      dwellTimers.current.forEach(t => t && clearTimeout(t));
    };
  }, [total]);

  return (
    <>
      {/* Section header */}
      <div className="relative z-10 border-t border-white/10">
        <div className="px-6 pb-16 pt-24 sm:px-10 sm:pt-32">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/30">
            {content.collectionNumber}
          </span>
          <h2
            className="mt-2 font-semibold leading-none tracking-[-0.035em] text-white"
            style={{ fontSize: 'clamp(2rem,5vw,3.75rem)' }}
          >
            {content.collectionHeading}
          </h2>
        </div>
      </div>

      {/* Sticky scroll container — each item = 100svh of scroll travel */}
      <div
        ref={containerRef}
        className="relative z-10"
        style={{ height: `${total * 100}svh` }}
      >
        {items.map((item, i) => (
          <section
            key={i}
            className="sticky top-0 h-svh overflow-hidden"
            style={{ backgroundColor: VANTA }}
            aria-label={item.label}
          >
            {/* Full-bleed parallax media */}
            {item.video ? (
              <video
                ref={el => { mediaRefs.current[i] = el; }}
                poster={item.image || undefined}
                muted
                loop
                playsInline
                preload="none"
                className="absolute inset-0 size-full object-cover"
                style={{ transform: 'translate3d(0px,0%,0px)', scale: '1.18', willChange: 'transform' }}
              >
                <source src={item.video} type="video/mp4" />
              </video>
            ) : item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={el => { mediaRefs.current[i] = el; }}
                src={item.image}
                alt={item.label}
                className="absolute inset-0 size-full object-cover"
                style={{ transform: 'translate3d(0px,0%,0px)', scale: '1.18', willChange: 'transform' }}
                loading="lazy"
                draggable={false}
              />
            ) : (
              <div
                ref={el => { mediaRefs.current[i] = el; }}
                className="absolute inset-0"
                style={{ background: GRADIENTS[i % GRADIENTS.length], transform: 'translate3d(0px,0%,0px)', scale: '1.18', willChange: 'transform' }}
              />
            )}

            {/* Top/bottom gradient vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: `linear-gradient(to bottom,rgba(10,7,5,.65) 0%,transparent 40%,rgba(10,7,5,.75) 100%)` }}
            />

            {/* White reveal bar — overflow-hidden clips the horizontally sliding label */}
            <div
              ref={el => { barRefs.current[i] = el; }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
              style={{ backgroundColor: FROST, color: VANTA, opacity: i === 0 ? 1 : 0 }}
            >
              <div className="flex items-center gap-10 py-8 sm:py-10">
                {/* Static: number + quote */}
                <div ref={el => { leftColRefs.current[i] = el; }} className="shrink-0 pl-6 sm:pl-10">
                  <p className="font-mono text-xs tabular-nums" style={{ color: `${VANTA}72` }}>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-5 whitespace-pre-line font-mono text-[0.7rem] uppercase leading-[1.7] tracking-[0.06em]">
                    {item.quote}
                  </p>
                </div>

                {/* Label — scroll-driven translateX, clipped by parent overflow-hidden */}
                <div
                  ref={el => { labelRefs.current[i] = el; }}
                  className="flex shrink-0 items-baseline gap-8 will-change-transform"
                  style={{ transform: i === 0 ? 'translate3d(0px,0px,0px)' : 'translate3d(808px,0px,0px)' }}
                >
                  <span
                    className="whitespace-nowrap font-semibold uppercase leading-none tracking-[-0.04em]"
                    style={{ fontSize: 'clamp(2.5rem,8vw,7rem)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="whitespace-nowrap font-mono text-[0.7rem] uppercase tracking-[0.18em]"
                    style={{ color: `${VANTA}72` }}
                  >
                    {item.count}
                  </span>
                </div>
              </div>
            </div>

            {/* Counter — bottom right */}
            <p
              className="absolute bottom-8 right-6 sm:right-10 font-mono text-[0.66rem] uppercase tracking-[0.2em]"
              style={{ color: `${FROST}99` }}
            >
              {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
