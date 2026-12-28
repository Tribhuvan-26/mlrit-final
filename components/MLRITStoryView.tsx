'use client';

import { useEffect, useRef, useState } from 'react';

import type { MLRIT_STORY } from '@/lib/content/pages/about-data';

const GHOST = '#d4cfc8';
const ACCENTS = ['#01741f', '#e85d04', '#01741f', '#e85d04', '#01741f'];

export default function MLRITStoryView({ letters: STORY }: typeof MLRIT_STORY) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef(0);

  useEffect(() => {
    // One measurement per frame while scrolling, instead of a loop that
    // measured layout every frame forever.
    const onScroll = () => {
      targetRef.current = window.scrollY;
      if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = () => {
      const el = wrapperRef.current;
      if (el) {
        const { top, height } = el.getBoundingClientRect();
        const scrolled = -top;
        const total = height - window.innerHeight;
        if (total > 0) {
          const p = Math.max(0, Math.min(1, scrolled / total));
          setActive(Math.min(STORY.length - 1, Math.floor(p * STORY.length)));
        }
      }
      rafRef.current = 0;
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [STORY.length]);

  return (
    <div ref={wrapperRef} style={{ height: `${STORY.length * 100}vh` }}>
      <div className="sticky top-0 h-screen bg-[#f7f5f0] flex flex-col justify-center overflow-hidden">


        {/* Full-width MLRIT letters */}
        <div
          className="relative flex items-center justify-center select-none leading-none px-4 md:px-8"
          style={{ gap: '0.5vw' }}
        >
          {STORY.map((s, i) => (
            <span
              key={i}
              className="font-sans font-black tracking-tighter transition-all duration-500"
              style={{
                fontSize:   'clamp(16vw, 20vw, 22vw)',
                color:      i === active ? ACCENTS[i % ACCENTS.length] : GHOST,
                lineHeight: 0.85,
              }}
            >
              {s.letter}
            </span>
          ))}
        </div>

        {/* Description below — cross-fades */}
        <div className="relative z-10 h-28 mt-8 flex items-center justify-center px-6">
          {STORY.map((s, i) => (
            <div
              key={i}
              className="absolute max-w-[85vw] md:max-w-[560px] text-center transition-all duration-500"
              style={{
                opacity:   i === active ? 1 : 0,
                transform: i === active ? 'translateY(0)' : i < active ? 'translateY(-10px)' : 'translateY(10px)',
                pointerEvents: i === active ? 'auto' : 'none',
              }}
            >
              <p className="font-sans text-[0.95rem] leading-relaxed text-muted">
                <strong className="text-foreground font-bold">{s.label}</strong>{' '}
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Dot nav */}
        <div className="relative z-10 flex justify-center gap-2 mt-6">
          {STORY.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width:      i === active ? '24px' : '6px',
                height:     '6px',
                background: i === active ? ACCENTS[active % ACCENTS.length] : '#d1d5db',
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
