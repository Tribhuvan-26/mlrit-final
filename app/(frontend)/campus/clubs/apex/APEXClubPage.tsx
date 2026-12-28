'use client';

import { useEffect, useRef } from 'react';
import type { APEX } from '@/lib/content/pages/clubs-data-pages';

import ApexHero                  from './components/ApexHero';
import ApexQuote                 from './components/ApexQuote';
import ApexAbout                 from './components/ApexAbout';
import ApexHowItWorks            from './components/ApexHowItWorks';
import ApexCollectionGallery      from './components/ApexCollectionGallery';
import ApexMemoryLane            from './components/ApexMemoryLane';
import ApexAtmosphere            from './components/ApexAtmosphere';
import ApexRedGlow               from './components/ApexRedGlow';

export default function APEXClubPage({ content }: { content: typeof APEX }) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = 'auto'; };
  }, []);

  const pageRef       = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);

  return (
    // overflow-x:clip (not hidden) — preserves position:sticky for all children
    <div ref={pageRef} className="relative bg-[#080808] text-white" style={{ overflowX: 'clip' }}>
      <ApexAtmosphere video={content.heroVideo} />
      <ApexRedGlow endRef={howItWorksRef} />

      <ApexHero content={content} />
      <ApexQuote content={content} />
      <ApexAbout content={content} />
      <ApexHowItWorks content={content} sectionRef={howItWorksRef} />
      <ApexCollectionGallery content={content} />
      <ApexMemoryLane content={content} />
    </div>
  );
}
