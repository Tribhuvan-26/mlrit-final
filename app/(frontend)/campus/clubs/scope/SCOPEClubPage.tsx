'use client';

import { useEffect, useRef } from 'react';
import type { SCOPE } from '@/lib/content/pages/clubs-data-pages';

import ScopeHero                   from './components/ScopeHero';
import ScopeQuote                  from './components/ScopeQuote';
import ScopeAbout                  from './components/ScopeAbout';
import ScopeHowItWorks             from './components/ScopeHowItWorks';
import ScopeCollectionGallery       from './components/ScopeCollectionGallery';
import ScopeMemoryLane             from './components/ScopeMemoryLane';
import ScopeBuiltTool              from './components/ScopeBuiltTool';
import ScopeAtmosphere             from './components/ScopeAtmosphere';
import ScopeGlow                   from './components/ScopeGlow';

export default function SCOPEClubPage({ content }: { content: typeof SCOPE }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = 'auto'; };
  }, []);

  const pageRef       = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);

  return (
    // overflow-x:clip (not hidden) — preserves position:sticky for all children
    <div ref={pageRef} className="relative bg-[#07090b] text-white" style={{ overflowX: 'clip' }}>
      <ScopeAtmosphere video={content.heroVideo} />
      <ScopeGlow endRef={howItWorksRef} />

      <ScopeHero content={content} />
      <ScopeQuote content={content} />
      <ScopeAbout content={content} />
      <ScopeHowItWorks content={content} sectionRef={howItWorksRef} />
      <ScopeCollectionGallery content={content} />
      <ScopeMemoryLane content={content} />
      <ScopeBuiltTool content={content} />
    </div>
  );
}
