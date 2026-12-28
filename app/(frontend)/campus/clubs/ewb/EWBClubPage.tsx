'use client';

import { useEffect, useRef } from 'react';
import type { EWB } from '@/lib/content/pages/clubs-data-pages';

import EwbHero          from './components/EwbHero';
import EwbQuote         from './components/EwbQuote';
import EwbAbout         from './components/EwbAbout';
import EwbHowItWorks    from './components/EwbHowItWorks';
import EwbCollectionGallery from './components/EwbCollectionGallery';
import EwbMemoryLane    from './components/EwbMemoryLane';
import EwbAtmosphere    from './components/EwbAtmosphere';
import EwbGlow          from './components/EwbGlow';

export default function EWBClubPage({ content }: { content: typeof EWB }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = 'auto'; };
  }, []);

  const pageRef       = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);

  return (
    // overflow-x:clip (not hidden) — preserves position:sticky for all children
    <div ref={pageRef} className="relative bg-[#070907] text-white" style={{ overflowX: 'clip' }}>
      <EwbAtmosphere />
      <EwbGlow endRef={howItWorksRef} />

      <EwbHero content={content} />
      <EwbQuote content={content} />
      <EwbAbout content={content} />
      <EwbHowItWorks content={content} sectionRef={howItWorksRef} />
      <EwbCollectionGallery content={content} />
      <EwbMemoryLane content={content} />
    </div>
  );
}
