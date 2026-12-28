'use client';

import { useEffect, useRef } from 'react';
import type { CODE } from '@/lib/content/pages/clubs-data-pages';

import CodeHero          from './components/CodeHero';
import CodeQuote         from './components/CodeQuote';
import CodeAbout         from './components/CodeAbout';
import CodeHowItWorks    from './components/CodeHowItWorks';
import CodeCollectionGallery from './components/CodeCollectionGallery';
import CodeMemoryLane    from './components/CodeMemoryLane';
import CodeAtmosphere    from './components/CodeAtmosphere';
import CodeGlow          from './components/CodeGlow';

export default function CODEClubPage({ content }: { content: typeof CODE }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = 'auto'; };
  }, []);

  const pageRef       = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);

  return (
    // overflow-x:clip (not hidden) — preserves position:sticky for all children
    <div ref={pageRef} className="relative bg-[#060a06] text-white" style={{ overflowX: 'clip' }}>
      <CodeAtmosphere video={content.heroVideo} />
      <CodeGlow endRef={howItWorksRef} />

      <CodeHero content={content} />
      <CodeQuote content={content} />
      <CodeAbout content={content} />
      <CodeHowItWorks content={content} sectionRef={howItWorksRef} />
      <CodeCollectionGallery content={content} />
      <CodeMemoryLane content={content} />
    </div>
  );
}
