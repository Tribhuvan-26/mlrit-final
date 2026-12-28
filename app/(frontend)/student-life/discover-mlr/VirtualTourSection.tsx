'use client';

import { useState, useCallback, useRef, useEffect, useId } from 'react';
import { Maximize2, Minimize2, RotateCcw, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DISCOVER_MLR } from '@/lib/content/pages/student-life-data';

type Data = typeof DISCOVER_MLR;
type TourLocation = Data['locations'][number];

const EASE = [0.22, 1, 0.36, 1] as const;

// ── Status announcer for screen readers ──────────────────────────────────────
function useAnnouncer() {
  const [msg, setMsg] = useState('');
  const announce = useCallback((text: string) => {
    setMsg('');
    setTimeout(() => setMsg(text), 50);
  }, []);
  return { msg, announce };
}

// ── Single iframe stage ───────────────────────────────────────────────────────
function TourStage({
  d,
  location,
  onLoad,
  onError,
  status,
}: {
  d: Data;
  location: TourLocation;
  onLoad: () => void;
  onError: () => void;
  status: 'loading' | 'ready' | 'error';
}) {
  return (
    <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 */ }}>
      {/* Loading shimmer */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            key="shimmer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-0 bg-neutral-100 flex flex-col items-center justify-center gap-3"
            aria-hidden="true"
          >
            <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
            <span className="font-mono text-[0.65rem] tracking-[0.16em] uppercase text-muted">
              {d.loadingText}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error state */}
      <AnimatePresence>
        {status === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute inset-0 bg-neutral-50 flex flex-col items-center justify-center gap-4 p-8 text-center"
          >
            <RotateCcw className="w-8 h-8 text-muted" aria-hidden="true" />
            <div>
              <p className="font-sans font-semibold text-foreground text-[0.95rem]">
                {d.errorTitle}
              </p>
              <p className="mt-1 text-muted text-[0.82rem] leading-relaxed max-w-xs">
                {d.errorText}{' '}
                <a
                  href={d.errorLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2"
                >
                  {d.errorLinkLabel}
                </a>{' '}
                {d.errorTextEnd}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Iframe — always mounted to fire onLoad/onError */}
      <iframe
        src={location.embedUrl || undefined}
        title={location.iframeTitle}
        allowFullScreen
        allow="fullscreen"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full border-0"
        style={{ opacity: status === 'ready' ? 1 : 0, transition: 'opacity 0.4s' }}
        onLoad={onLoad}
        onError={onError}
      />
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function VirtualTourSection({ d }: { d: Data }) {
  const tabs = [...new Set(d.locations.map((l) => l.tab))];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  // Position in d.locations: two locations may share a title.
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLocation: TourLocation | undefined = d.locations[activeIndex];
  const [iframeStatus, setIframeStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const { msg: ariaMsg, announce } = useAnnouncer();
  const catTabsId = useId();

  // Switch category
  const handleCategoryChange = useCallback(
    (tab: string) => {
      setActiveTab(tab);
      const first = d.locations.findIndex((l) => l.tab === tab);
      setActiveIndex(first);
      setIframeStatus('loading');
      announce(`Switched to ${tab} tour. Showing ${d.locations[first].title}.`);
    },
    [announce, d.locations]
  );

  // Switch location
  const handleLocationChange = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      setActiveIndex(index);
      setIframeStatus('loading');
      announce(`Loading 360° view of ${d.locations[index].title}.`);
    },
    [activeIndex, announce, d.locations]
  );

  // Category keyboard navigation (arrow keys)
  const handleCategoryKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const len = tabs.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % len;
    if (e.key === 'ArrowLeft') next = (idx - 1 + len) % len;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = len - 1;
    if (next >= 0) {
      e.preventDefault();
      document.querySelectorAll<HTMLButtonElement>(`[data-cat-tab]`)[next]?.focus();
      handleCategoryChange(tabs[next]);
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!activeLocation) return null;

  return (
    <section aria-labelledby="vt-heading" className="bg-cream">
      {/* Live region for screen readers */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {ariaMsg}
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-10 lg:px-16 py-7 md:py-14">
        {/* Section header */}
        <div className="mb-8 md:mb-16 max-w-[680px]">
          <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-[0.22em] uppercase text-primary">
            <MapPin className="w-3 h-3" aria-hidden="true" />
            {d.eyebrow}
          </span>
          <h2
            id="vt-heading"
            className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,4vw,3.2rem)] leading-[1.04]"
          >
            {d.heading}{' '}
            <span className="font-display italic font-medium text-secondary">
              {d.headingItalic}
            </span>
          </h2>
          <p className="mt-5 text-muted leading-[1.75] text-[1.02rem] max-w-[560px]">
            {d.intro}
          </p>
        </div>

        {/* ── Category tabs — horizontal pill row ───────────────────────── */}
        <div
          role="tablist"
          aria-label="Tour categories"
          id={catTabsId}
          className="flex flex-wrap gap-2 mb-5"
        >
          {tabs.map((tab, idx) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                role="tab"
                data-cat-tab
                aria-selected={isActive}
                aria-controls="vt-stage-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleCategoryChange(tab)}
                onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                className={`px-5 py-2 rounded-full font-sans font-semibold text-[0.85rem] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
                  isActive
                    ? 'bg-foreground text-white shadow-sm'
                    : 'bg-white text-muted border border-border hover:text-foreground hover:border-foreground/30'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* ── Main content: location list + tour stage side by side ─── */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 lg:items-start">

          {/* Location list — vertical, scrollable */}
          <div
            className="lg:w-[200px] xl:w-[220px] flex-none"
            aria-label={`Locations in ${activeTab}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="flex flex-col gap-0.5"
              >
                {d.locations.map((loc, i) => {
                  if (loc.tab !== activeTab) return null;
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={i}
                      onClick={() => handleLocationChange(i)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-[0.82rem] font-sans leading-snug transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-1 ${
                        isActive
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'text-muted hover:text-foreground hover:bg-white'
                      }`}
                    >
                      {loc.title}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tour stage */}
          <div className="flex-1 min-w-0">
            {/* Stage wrapper */}
            <div
              id="vt-stage-panel"
              role="tabpanel"
              aria-label={`Tour: ${activeLocation.title}`}
              ref={stageRef}
              className="relative rounded-2xl overflow-hidden border border-border/50 shadow-card-soft bg-neutral-100"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <TourStage
                    d={d}
                    location={activeLocation}
                    status={iframeStatus}
                    onLoad={() => setIframeStatus('ready')}
                    onError={() => setIframeStatus('error')}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Fullscreen button */}
              <button
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Active location label */}
            <div className="mt-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
              <p className="font-sans font-semibold text-foreground text-[0.88rem]">
                {activeLocation.title}
              </p>
              <span className="text-muted text-[0.82rem]">
                · {activeTab}
              </span>
            </div>
          </div>{/* end tour stage */}
        </div>{/* end location list + stage row */}
      </div>{/* end container */}
    </section>
  );
}
