'use client';

import LeaderScrollStack, { LeaderStackItem } from './LeaderScrollStack';

export type Leader = { tag: string; name: string; role: string; img: string; message: string; accent: string };
export type LeadershipCopy = { eyebrow: string; titleLead: string; titleAccent: string; intro: string };

const gradientText: React.CSSProperties = {
  backgroundImage: 'linear-gradient(180deg, var(--foreground) 0%, var(--primary) 115%)',
  WebkitBackgroundClip: 'text', backgroundClip: 'text',
  WebkitTextFillColor: 'transparent', color: 'transparent',
};

export default function LeadershipCards({ leaders: LEADERS, copy }: { leaders: Leader[]; copy: LeadershipCopy }) {
  return (
    <section className="bg-[#f7f5f0] py-8 md:py-20">
      <div className="w-full px-4 md:px-10 lg:px-12">

        {/* Heading */}
        <div className="mb-4">
          <span className="font-mono text-[0.7rem] font-bold tracking-[0.22em] uppercase text-secondary">{copy.eyebrow}</span>
          <h2 className="mt-3 font-sans font-black tracking-tighter-2 text-foreground text-[clamp(2rem,3.6vw,3rem)] leading-[1.04]">
            {copy.titleLead}{' '}
            <span className="font-display italic font-medium" style={gradientText}>{copy.titleAccent}</span>
          </h2>
          <p className="mt-3 text-muted text-[1rem] leading-relaxed max-w-[520px]">
            {copy.intro}
          </p>
        </div>
      </div>

      <div className="w-full px-4 md:px-10 lg:px-12">
        <LeaderScrollStack
          itemDistance={60}
          itemScale={0.028}
          itemStackDistance={20}
          stackPosition="18%"
          scaleEndPosition="8%"
          baseScale={0.92}
          bottomSpace="10vh"
        >
          {LEADERS.map((l, i) => (
            <LeaderStackItem key={i}>
              <div
                className="rounded-2xl overflow-hidden bg-white border border-border shadow-card-soft grid grid-cols-1 md:grid-cols-[320px_1fr]"
                style={{ borderTop: `3px solid ${l.accent}` }}
              >
                {/* Short image */}
                <div className="relative overflow-hidden" style={{ minHeight: '180px' }}>
                  {l.img && <img
                    src={l.img}
                    alt={l.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 font-mono text-[0.58rem] text-white/80 tracking-widest bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {String(i + 1).padStart(2, '0')} / {String(LEADERS.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-4 md:p-7">
                  <div>
                    <span className="font-mono text-[0.6rem] font-bold tracking-[0.2em] uppercase text-primary">
                      {l.tag}
                    </span>
                    <h3 className="mt-2 font-sans font-black text-foreground text-[clamp(1.1rem,1.8vw,1.5rem)] leading-snug tracking-tight">
                      {l.name}
                    </h3>
                    <p className="mt-1 font-mono text-[0.7rem] text-muted tracking-wide">
                      {l.role}
                    </p>
                    <div className="my-3 md:my-5 h-px bg-border" />
                    <blockquote className="pl-4 border-l-2 border-primary">
                      <p className="font-display italic text-[0.98rem] text-foreground/72 leading-relaxed">
                        &ldquo;{l.message}&rdquo;
                      </p>
                    </blockquote>
                  </div>
                  <div className="mt-4 md:mt-6 h-0.5 w-10 rounded-full" style={{ background: l.accent }} />
                </div>
              </div>
            </LeaderStackItem>
          ))}
        </LeaderScrollStack>
      </div>
    </section>
  );
}
