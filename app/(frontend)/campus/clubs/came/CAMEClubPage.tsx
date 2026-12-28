'use client';

import { useEffect, useRef } from 'react';
import type { CAME } from '@/lib/content/pages/clubs-data-pages';

import CameHero          from './components/CameHero';
import CameQuote         from './components/CameQuote';
import CameAbout         from './components/CameAbout';
import CameHowItWorks    from './components/CameHowItWorks';
import CameCollectionGallery from './components/CameCollectionGallery';
import CameMemoryLane    from './components/CameMemoryLane';
import CameAtmosphere    from './components/CameAtmosphere';
import CameGlow          from './components/CameGlow';

export default function CAMEClubPage({ content }: { content: typeof CAME }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = 'auto'; };
  }, []);

  const pageRef       = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);

  return (
    // overflow-x:clip (not hidden) — preserves position:sticky for all children
    <div ref={pageRef} className="relative bg-[#0a0705] text-white" style={{ overflowX: 'clip' }}>
      <CameAtmosphere video={content.heroVideo} />
      <CameGlow endRef={howItWorksRef} />

      <CameHero content={content} />
      <CameQuote content={content} />
      <CameAbout content={content} />
      <CameHowItWorks content={content} sectionRef={howItWorksRef} />
      <CameCollectionGallery content={content} />
      <CameMemoryLane content={content} />
    </div>
  );
}
