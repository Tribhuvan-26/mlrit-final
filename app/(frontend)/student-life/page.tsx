import Image from 'next/image';
import type { Metadata } from 'next';
import MemoryLane from './MemoryLane';
import CurvedLoopText from './CurvedLoopText';
import { getSection } from '@/lib/content/client';
import { getPageData } from '@/lib/content/page-data';
import { STUDENT_LIFE_OVERVIEW } from '@/lib/content/pages/student-life-data';
import { asText } from '@/lib/content/values';

export const metadata: Metadata = {
  title: 'Student Life | MLR Institute of Technology',
  description:
    'Life at MLRIT goes far beyond academics — shared moments, lasting friendships, and a campus that becomes home.',
};

export default async function StudentLifeOverviewPage() {
  const row = await getSection('student-life', 'overview').catch(() => null);
  const c = (row?.content ?? {}) as Record<string, unknown>;
  const d = await getPageData('student-life/overview', STUDENT_LIFE_OVERVIEW);
  const copy = (key: string, fallback: string) => asText(c[key], fallback);
  return (
    // Page-level cream canvas — editorial off-white foundation
    <div className="bg-cream">

      {/* ─── HERO ───────────────────────────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          backgroundColor: '#0c0c0e',
          height: 'clamp(480px, 54.375vw, 900px)',
        }}
        aria-label="Student Life at MLRIT"
      >
        {/* z-0: Background photo */}
        <Image
          src={d.heroImage}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden="true"
        />

        {/* z-1: Dark-to-transparent gradient for text contrast */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(105deg, rgba(9,9,9,0.88) 0%, rgba(9,9,9,0.55) 45%, rgba(9,9,9,0.15) 100%)',
          }}
        />

        {/* z-2: Scrolling marquee text — sits in front of bg, behind person */}
        <div
          className="absolute inset-x-0 z-[2]"
          style={{ top: 'calc(-11.11vw + 14vw)' }}
        >
          <CurvedLoopText
            text={copy('aLifetimeOfMemories', 'A lifetime of memories')}
            fontSize={130}
            fontWeight="600"
            letterSpacing="-2px"
            color="#ffffff"
            baseVelocity={80}
            curveAmount={55}
            direction={-1}
          />
        </div>

        {/* z-3: Foreground person — PNG with transparent background.
            Place hero-person.png in /public/images/student-life/.
            The person renders IN FRONT of the marquee text, creating the
            "text acts as border behind person" effect from the reference. */}
        <div
          className="absolute z-[3]"
          style={{
            right: 'clamp(20px, 8vw, 160px)',
            bottom: 0,
            width: 'clamp(280px, 38vw, 580px)',
            height: '100%',
          }}
        >
          <Image
            src={d.personImage}
            alt={d.personAlt}
            fill
            quality={85}
            sizes={copy('maxWidth768px80vw', '(max-width: 768px) 80vw, 38vw')}
            className="object-contain object-bottom"
          />
        </div>

        {/* z-4: Quote — bottom-left */}
        <p
          className="absolute z-[4] text-white font-sans"
          style={{
            left: 'clamp(20px, 3.96vw, 57px)',
            bottom: 'clamp(20px, 12.6%, 99px)',
            fontSize: 'clamp(0.8rem, 1.67vw, 1.5rem)',
            lineHeight: 1.45,
            maxWidth: 'clamp(180px, 23.96vw, 345px)',
          }}
        >
          &ldquo;{d.heroQuote}&rdquo;
        </p>
      </section>

      {/* ─── WELCOME + MEMORY LANE ────────────────────────────────────────── */}
      <MemoryLane items={d.memoryPhotos} />

      {/* ─── STATS ────────────────────────────────────────────────────────── */}
      <section
        className="w-full py-10 md:py-20"
        aria-label="Student life at a glance"
      >
        {/* Heading block */}
        <div className="text-center px-4 md:px-6 mb-8 md:mb-16">
          <h2
            className="font-sans font-semibold"
            style={{
              fontSize: 'clamp(1.5rem, 2.78vw, 2.5rem)',
              lineHeight: 1.25,
              color: '#0f0f0f',
            }}
          >{copy('welcomeToStudentLife', 'Welcome to Student Life')}<br />
            {d.welcomeJoiner} <em className="font-display italic" style={{ fontStyle: 'italic' }}>{copy('mlrInstituteOfTechnology', 'MLR Institute of Technology')}</em>
          </h2>
          <p
            className="mt-3 font-sans"
            style={{ fontSize: 'clamp(0.875rem, 1.11vw, 1rem)', color: '#5e5d57' }}
          >{copy('whereLearningMeetsLiving', 'Where learning meets living — every day on campus')}</p>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center">
          {d.stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center px-5 md:px-12 py-4"
              style={{
                borderLeft: i > 0 ? '1px solid rgba(15,15,15,0.10)' : 'none',
                minWidth: 'clamp(140px, 18vw, 220px)',
              }}
            >
              <span
                className="font-display italic"
                style={{
                  fontSize: 'clamp(2.5rem, 5.56vw, 5rem)',
                  lineHeight: 1,
                  color: '#c9a84c',
                  letterSpacing: '-0.02em',
                }}
              >
                {stat.value}
              </span>
              <span
                className="mt-2 font-sans text-center"
                style={{
                  fontSize: 'clamp(0.8rem, 1vw, 0.9rem)',
                  letterSpacing: '0.02em',
                  color: '#27272a',
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CELEBRATE CAMPUS ENGAGEMENTS ─────────────────────────────────── */}
      <section
        className="w-full py-8 md:py-14"
        style={{ backgroundColor: '#f1ece1' }}
        aria-label="Campus Engagements"
      >
        <div className="mx-auto px-4 md:px-10" style={{ maxWidth: '1360px' }}>
          {/* Full-width rounded image */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              borderRadius: '16px',
              height: 'clamp(260px, 34.72vw, 500px)',
            }}
          >
            <Image
              src={d.engagementsImage}
              alt={d.engagementsAlt}
              fill
              quality={85}
              sizes={copy('maxWidth1360px100vw', '(max-width: 1360px) 100vw, 1360px')}
              className="object-cover object-center"
            />
          </div>

          {/* Two-column text row */}
          <div className="mt-6 md:mt-10 flex flex-col md:flex-row md:items-start gap-4 md:gap-0">
            {/* Left: heading */}
            <div className="md:w-1/2 md:pr-12">
              <h2
                className="font-sans font-semibold"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', lineHeight: 1.2, color: '#0f0f0f' }}
              >{copy('celebrateCampus', 'Celebrate Campus')}</h2>
              <span
                className="font-display italic"
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                  lineHeight: 1.2,
                  color: '#c9a84c',
                  display: 'block',
                }}
              >{copy('engagements', 'Engagements')}</span>
            </div>

            {/* Right: body copy */}
            <div className="md:w-1/2">
              <p
                className="font-sans leading-relaxed"
                style={{ fontSize: 'clamp(0.875rem, 1.11vw, 1rem)', color: '#5e5d57' }}
              >{copy('diveIntoCampusClubs', 'Dive into campus clubs, cultural fests, sports leagues, and academic competitions that spark growth and lasting memories. At MLRIT, every event is a chance to discover your passion, build your network, and create experiences that stay with you long after graduation.')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
