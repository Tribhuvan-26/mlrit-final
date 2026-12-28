'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { useLeafControls } from '../../useLeafControls';
import type { SCOPE } from '@/lib/content/pages/clubs-data-pages';

type Content = typeof SCOPE;

const SCOPE_CYAN = '#00C2FF';

interface PageContent {
  type: 'cover' | 'domain' | 'blank';
  n?: string;
  title?: string;
  sub?: string;
  body?: string;
  color: string;
  bg: string;
}

// One look per domain page, repeated when there are more domains than looks.
const DOMAIN_STYLES = [
  { color: SCOPE_CYAN, bg: 'linear-gradient(145deg, #000d14 0%, #001f2e 55%, #000d14 100%)' },
  { color: '#3DD9A4', bg: 'linear-gradient(145deg, #001a12 0%, #00302a 55%, #001a12 100%)' },
  { color: '#5B9EE8', bg: 'linear-gradient(145deg, #040d18 0%, #0a1a30 55%, #040d18 100%)' },
  { color: '#9333EA', bg: 'linear-gradient(145deg, #0d0020 0%, #1a0040 55%, #0d0020 100%)' },
  { color: '#22D3EE', bg: 'linear-gradient(145deg, #001416 0%, #002830 55%, #001416 100%)' },
  { color: '#6EE7B7', bg: 'linear-gradient(145deg, #001a10 0%, #00301e 55%, #001a10 100%)' },
];
const COVER: PageContent = { type: 'cover', color: SCOPE_CYAN, bg: 'linear-gradient(145deg, #000d14 0%, #001f2e 45%, #000d14 100%)' };
const BLANKS: PageContent[] = [
  { type: 'blank', color: SCOPE_CYAN, bg: 'linear-gradient(145deg, #000810 0%, #001020 100%)' },
];

/** Pages in reading order, paired as [front, back] of each physical leaf. */
function buildLeaves(domains: Content['domains']): [PageContent, PageContent][] {
  const pages: PageContent[] = [
    COVER,
    ...domains.map((domain, i) => ({
      type: 'domain' as const,
      n: String(i + 1).padStart(2, '0'),
      ...domain,
      ...DOMAIN_STYLES[i % DOMAIN_STYLES.length],
    })),
    ...BLANKS,
  ];
  if (pages.length % 2) pages.push({ type: 'blank', color: SCOPE_CYAN, bg: '#000810' });
  const leaves: [PageContent, PageContent][] = [];
  for (let i = 0; i < pages.length; i += 2) leaves.push([pages[i], pages[i + 1]]);
  return leaves;
}

function PageFace({ page, copy }: { page: PageContent; copy: Content }) {
  const pad = 'clamp(28px, 4.5vw, 56px)';

  if (page.type === 'blank') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: page.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: 'clamp(0.52rem, 0.8vw, 0.65rem)', fontWeight: 900, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.08)', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          {copy.bookMark}
        </span>
      </div>
    );
  }

  if (page.type === 'cover') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: page.bg, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: pad, overflow: 'hidden' }}>
        {[0.22, 0.44, 0.66, 0.88].map(p => (
          <div key={p} aria-hidden style={{ position: 'absolute', top: `${p * 100}%`, left: '8%', right: '8%', height: 1, background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 24, height: 2, background: page.color, borderRadius: 999, opacity: 0.7 }} />
          <span style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: 'clamp(0.52rem, 0.8vw, 0.65rem)', fontWeight: 900, letterSpacing: '0.26em', textTransform: 'uppercase', color: page.color, opacity: 0.8 }}>
            {copy.bookMark}
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h3 style={{ fontSize: 'clamp(1.6rem, 4vw, 3.6rem)', fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.92, whiteSpace: 'pre-line', margin: 0 }}>
            {copy.coverTitle}
          </h3>
          <p style={{ fontSize: 'clamp(0.7rem, 0.95vw, 0.82rem)', color: 'rgba(255,255,255,0.38)', lineHeight: 1.65, margin: 0, maxWidth: 380 }}>
            {copy.coverText}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ height: 3, width: 32, background: page.color, borderRadius: 999, opacity: 0.5 }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, background: page.bg, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: pad, overflow: 'hidden' }}>
      <span style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: 'clamp(0.58rem, 0.9vw, 0.72rem)', fontWeight: 900, letterSpacing: '0.2em', color: page.color, opacity: 0.75 }}>
        {page.n}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h3 style={{ fontSize: 'clamp(1.25rem, 3vw, 2.6rem)', fontWeight: 900, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.0, whiteSpace: 'pre-line', margin: 0 }}>
          {page.title}
        </h3>
        <p style={{ fontSize: 'clamp(0.68rem, 0.9vw, 0.8rem)', color: 'rgba(255,255,255,0.46)', lineHeight: 1.7, margin: 0 }}>
          {page.body}
        </p>
        <div style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: 'clamp(0.44rem, 0.58vw, 0.55rem)', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.18)' }}>
          {page.sub}
        </div>
      </div>
      <div style={{ height: 3, width: 36, background: page.color, borderRadius: 999, opacity: 0.65 }} />
    </div>
  );
}

export default function ScopeHowItWorks({
  content,
  sectionRef: externalRef,
}: {
  content: Content;
  sectionRef?: React.RefObject<HTMLElement | null>;
}) {
  const internalRef = useRef<HTMLElement>(null);
  const sectionRef  = (externalRef ?? internalRef) as React.RefObject<HTMLElement>;

  const [flippedCount, setFlippedCount] = useState(0);
  const [isBookClosed, setIsBookClosed] = useState(true);
  const flippedRef = useRef(0);
  const tiltStopped = useRef(false);

  const bookContainerControls = useAnimationControls();
  const tiltControls = useAnimationControls();
  const leafPairs = useMemo(() => buildLeaves(content.domains), [content.domains]);
  const totalLeaves = leafPairs.length;
  const controlsPool = useLeafControls(totalLeaves);

  useEffect(() => {
    let cancelled = false;
    async function runTilt() {
      await new Promise<void>(r => setTimeout(r, 1200));
      while (!cancelled && !tiltStopped.current) {
        await tiltControls.start({ rotateY: -14, transition: { duration: 1.1, ease: [0.4, 0, 0.2, 1] } });
        if (cancelled || tiltStopped.current) break;
        await tiltControls.start({ rotateY: 0, transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } });
        if (cancelled || tiltStopped.current) break;
        await new Promise<void>(r => setTimeout(r, 2800));
      }
    }
    runTilt();
    return () => { cancelled = true; };
  }, [tiltControls]);

  const BOOK_W = 'min(420px, 88vw)';
  const BOOK_H = 'clamp(400px, 58vw, 620px)';
  const SHIFT_X = Math.min(420, typeof window !== 'undefined' ? window.innerWidth * 0.88 : 420) / 2;

  const stopTilt = () => {
    tiltStopped.current = true;
    tiltControls.stop();
    tiltControls.start({ rotateY: 0, transition: { duration: 0.3, ease: 'easeOut' } });
  };

  const openBook = () => {
    stopTilt();
    setIsBookClosed(false);
    bookContainerControls.start({ x: SHIFT_X, transition: { duration: 0.6, ease: 'easeInOut' } });
  };

  const handleNext = async () => {
    const current = flippedRef.current;
    if (current === 0) openBook();
    if (current < totalLeaves) {
      setFlippedCount(current + 1);
      flippedRef.current = current + 1;
      await controlsPool[current].start({
        rotateY: -180,
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
      });
    } else {
      bookContainerControls.start({ x: 0, transition: { duration: 0.8, ease: 'easeInOut' } });
      for (let i = totalLeaves - 1; i >= 0; i--) {
        controlsPool[i].start({ rotateY: 0, transition: { duration: 0.5, ease: 'easeInOut' } });
        await new Promise<void>(r => setTimeout(r, 80));
      }
      setFlippedCount(0);
      flippedRef.current = 0;
      setIsBookClosed(true);
    }
  };

  const handlePrev = async () => {
    const current = flippedRef.current;
    if (current === 0) return;
    const target = current - 1;
    setFlippedCount(target);
    flippedRef.current = target;
    await controlsPool[target].start({
      rotateY: 0,
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
    });
    if (target === 0) {
      bookContainerControls.start({ x: 0, transition: { duration: 0.6, ease: 'easeInOut' } });
      setIsBookClosed(true);
    }
  };

  return (
    <section ref={sectionRef} className="relative z-10 py-24" aria-label="How the club works">

      <div className="max-w-[1400px] mx-auto mb-16 px-6 md:px-10 lg:px-16">
        <div className="flex items-center gap-3 mb-4">
          <span aria-hidden className="h-px w-6" style={{ backgroundColor: SCOPE_CYAN }} />
          <span className="font-mono text-[0.68rem] font-bold tracking-[0.3em] uppercase" style={{ color: SCOPE_CYAN }}>
            {content.howEyebrow}
          </span>
        </div>
        <h2 className="font-sans font-black text-white leading-[1.02]" style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2.4rem)' }}>
          {content.howHeading}
        </h2>
      </div>

      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          perspective: 2500,
          cursor: 'pointer',
          overflow: 'visible',
          paddingBottom: 48,
        }}
      >
        <motion.div
          animate={tiltControls}
          initial={{ rotateY: 0 }}
          style={{ transformStyle: 'preserve-3d', transformOrigin: 'left center' }}
        >
        <motion.div
          animate={bookContainerControls}
          style={{
            width: BOOK_W,
            height: BOOK_H,
            position: 'relative',
            transformStyle: 'preserve-3d',
            boxShadow: isBookClosed
              ? '8px 10px 40px 0px rgba(0,0,0,0.75)'
              : '0px 0px 0px transparent',
            transition: 'box-shadow 0.6s ease',
          }}
        >
          <div onClick={isBookClosed ? handleNext : handlePrev} style={{ position: 'absolute', inset: 0, right: '50%', zIndex: 200, cursor: isBookClosed ? 'pointer' : flippedCount > 0 ? 'w-resize' : 'default' }} aria-label="Previous page" />
          <div onClick={handleNext} style={{ position: 'absolute', inset: 0, left: '50%', zIndex: 200, cursor: 'e-resize' }} aria-label="Next page" />

          {leafPairs.map(([frontPage, backPage], index) => {
            const isFlipped  = index < flippedCount;
            const isFlipping = index === flippedCount - 1;
            const zOffset    = isFlipped ? index * 0.4 : (totalLeaves - index) * 0.4;
            const zIndex     = isFlipping ? 100 : isFlipped ? index : totalLeaves - index;
            const br         = 12;

            return (
              <motion.div
                key={index}
                animate={controlsPool[index]}
                initial={{ rotateY: 0 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  zIndex,
                  transform: `translateZ(${zOffset}px)`,
                  willChange: 'transform',
                }}
              >
                <div
                  style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    borderRadius: `0px ${br}px ${br}px 0px`,
                    overflow: 'hidden',
                  }}
                >
                  <PageFace page={frontPage} copy={content} />
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '12%', background: 'linear-gradient(to right, rgba(0,0,0,0.18), transparent)', pointerEvents: 'none' }} />
                </div>

                <div
                  style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg) translateZ(0.01px)',
                    borderRadius: `${br}px 0px 0px ${br}px`,
                    overflow: 'hidden',
                  }}
                >
                  <PageFace page={backPage} copy={content} />
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '12%', background: 'linear-gradient(to left, rgba(0,0,0,0.18), transparent)', pointerEvents: 'none' }} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        </motion.div>
      </div>

      <div className="flex justify-center gap-8">
        <span style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
          {isBookClosed ? content.openHint : content.prevHint}
        </span>
        <span style={{ fontFamily: 'var(--font-mono), ui-monospace, monospace', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
          {isBookClosed ? '' : flippedCount < totalLeaves ? content.nextHint : content.closeHint}
        </span>
      </div>

    </section>
  );
}
