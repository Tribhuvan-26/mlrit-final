'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Users, UserRound, GraduationCap, Pause, Play, Instagram, Linkedin } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import { categoryAccent, type Club, type ClubEvent, type ClubMemoryImage } from '@/lib/clubs';
import type { CLUBS_DETAIL } from '@/lib/content/pages/clubs-data';

type Content = typeof CLUBS_DETAIL;

const withClub = (text: string, club: Club) => text.split('{club}').join(club.shortName);

// ─── Shared section-header bits — same pattern used across the clubs pages ────

function Eyebrow({ children, accent }: { children: React.ReactNode; accent?: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] font-bold tracking-[0.26em] uppercase text-secondary">
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent ?? 'currentColor' }} aria-hidden />
      {children}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-sans font-black tracking-tighter-2 leading-[1.04] text-white"
      style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)' }}
    >
      {children}
    </h2>
  );
}

// ─── Scroll word light-up — same mechanism as sports page ScrollOverview ────────

function BoldWord({
  word,
  globalIdx,
  total,
  progress,
}: {
  word: string;
  globalIdx: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const scrollBand = 0.9;
  const half   = scrollBand / total;
  const center = (globalIdx / total) * scrollBand + half * 0.5;
  const lo = Math.max(0, center - half * 2);
  const hi = Math.min(1, center + half * 0.5);

  const lit = useTransform(progress, [lo, hi], [0, 1]);
  const color = useTransform(lit, (v) => {
    // dim white/70 (rgba(255,255,255,0.4)) to white
    const alpha = 0.35 + 0.65 * v;
    return `rgba(255,255,255,${alpha.toFixed(2)})`;
  });

  return (
    <motion.span style={{ color }} className="inline mr-[0.22em]">
      {word}
    </motion.span>
  );
}

function LitParagraph({
  text,
  startIdx,
  total,
  progress,
  className,
  style,
}: {
  text: string;
  startIdx: number;
  total: number;
  progress: MotionValue<number>;
  className?: string;
  style?: React.CSSProperties;
}) {
  const words = text.split(' ');
  return (
    <p className={className} style={style}>
      {words.map((word, i) => (
        <BoldWord key={i} word={word} globalIdx={startIdx + i} total={total} progress={progress} />
      ))}
    </p>
  );
}

// ─── About — What / Why / What we do ───────────────────────────────────────────

function AboutSection({ club, content }: { club: Club; content: Content }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const whatText = club.about ? club.about.what : (club.description ?? '');
  const whyText  = club.about ? club.about.why : '';
  const whatWords = whatText.split(' ').length;
  const whyWords  = whyText.split(' ').length;
  const totalWords = whatWords + whyWords;

  const litContent = (
    <div className="space-y-6 md:space-y-10">
      {club.about && club.tagline && (
        <p className="font-display italic font-medium text-warm leading-snug"
          style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)' }}>
          &ldquo;{club.tagline}&rdquo;
        </p>
      )}
      <div>
        <h3 className="font-sans font-extrabold text-white text-[1.15rem] mb-3">
          {club.about ? withClub(content.whatHeading, club) : content.plainAboutHeading}
        </h3>
        <LitParagraph
          text={whatText}
          startIdx={0}
          total={totalWords}
          progress={scrollYProgress}
          className="leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 1.2vw, 1.15rem)' }}
        />
      </div>
      {club.about && (
        <div>
          <h3 className="font-sans font-extrabold text-white text-[1.15rem] mb-3">{withClub(content.whyHeading, club)}</h3>
          <LitParagraph
            text={whyText}
            startIdx={whatWords}
            total={totalWords}
            progress={scrollYProgress}
            className="leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.2vw, 1.15rem)' }}
          />
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Tall sticky container — scroll drives the word light-up (sports page pattern) */}
      <div ref={containerRef} className="bg-ink relative" style={{ height: '400vh' }}>
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="w-full px-4 md:px-10 lg:px-16 max-w-[900px] mx-auto py-8 md:py-24">
            <Eyebrow>{content.aboutEyebrow}</Eyebrow>
            <div className="mt-6">
              {litContent}
            </div>
          </div>
        </div>
      </div>

      {/* Non-sticky: activities, recognition, socials — normal scroll flow below */}
      {club.about && (
        <section className="bg-ink border-t border-white/06">
          <div className="w-full px-4 md:px-10 lg:px-16 max-w-[900px] mx-auto py-8 md:py-24 space-y-8 md:space-y-14">
            {club.about.activities.length > 0 && (
            <Reveal>
              <h3 className="font-sans font-extrabold text-white text-[1.15rem] mb-6">{content.activitiesHeading}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {club.about.activities.map((a, i) => (
                  <Reveal key={i} delay={0.05 * i}>
                    <div className="rounded-xl border border-white/10 p-5" style={{ backgroundColor: '#16161a' }}>
                      <h4 className="font-sans font-bold text-white text-[0.95rem] mb-1.5">{a.title}</h4>
                      <p className="text-white/50 text-[0.85rem] leading-relaxed">{a.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
            )}

            {club.about.recognition && (
              <Reveal className="pt-6 md:pt-10 border-t border-white/10">
                <h3 className="font-sans font-extrabold text-white text-[1.15rem] mb-2">{content.recognitionHeading}</h3>
                <p className="text-white/70 leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.15rem)' }}>
                  {club.about.recognition}
                </p>
              </Reveal>
            )}

            {(club.instagramUrl || club.linkedinUrl) && (
              <Reveal className="flex items-center gap-4">
                {club.instagramUrl && (
                  <a href={club.instagramUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={`${club.shortName} on Instagram`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/14 text-white/60 hover:text-white hover:border-white/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                    <Instagram className="w-4 h-4" aria-hidden />
                  </a>
                )}
                {club.linkedinUrl && (
                  <a href={club.linkedinUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={`${club.shortName} on LinkedIn`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/14 text-white/60 hover:text-white hover:border-white/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                    <Linkedin className="w-4 h-4" aria-hidden />
                  </a>
                )}
              </Reveal>
            )}
          </div>
        </section>
      )}
    </>
  );
}

// ─── Event posters — placeholder artwork, hover reveals what the event was ───

function EventPosterTile({ ev, content: copy }: { ev: ClubEvent; content: Content }) {
  const content = (
    <>
      {/* Base face — real poster art if we have it, otherwise a placeholder */}
      {ev.posterImage ? (
        <>
          <Image
            src={ev.posterImage}
            alt={`${ev.title} poster`}
            fill
            className="object-contain"
            sizes="360px"
            quality={85}
          />
          {/* Instagram's own preview crop cuts text close to the edges — a soft
              vignette fades that into black so it reads as intentional framing
              rather than a hard slice, until real poster files replace this. */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: [
                'linear-gradient(90deg, rgba(5,5,5,0.97) 0%, transparent 26%, transparent 74%, rgba(5,5,5,0.97) 100%)',
                'linear-gradient(180deg, rgba(5,5,5,0.97) 0%, transparent 26%, transparent 74%, rgba(5,5,5,0.97) 100%)',
              ].join(', '),
            }}
          />
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          {ev.tag && (
            <span className="font-mono text-[0.56rem] font-bold tracking-[0.16em] uppercase text-white/50 mb-3">
              {ev.tag}
            </span>
          )}
          <h4 className="font-sans font-black text-white leading-tight text-[1.05rem]">
            {ev.title}
          </h4>
          {ev.link ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] font-bold tracking-[0.14em] uppercase text-white/35 mt-4">
              <Instagram className="w-3 h-3" aria-hidden />
              {copy.viewPostLabel}
            </span>
          ) : (
            <span className="font-mono text-[0.5rem] font-bold tracking-[0.14em] uppercase text-white/25 mt-4">
              {copy.samplePosterLabel}
            </span>
          )}
        </div>
      )}

      {/* Always-visible corner badge — signals the real poster links out */}
      {ev.link && ev.posterImage && (
        <span
          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white z-10"
          style={{ backgroundColor: 'rgba(12,12,14,0.72)', backdropFilter: 'blur(6px)' }}
        >
          <Instagram className="w-3.5 h-3.5" aria-hidden />
        </span>
      )}

      {/* Hover overlay — event info */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(180deg, rgba(12,12,14,0) 0%, rgba(12,12,14,0.92) 60%, rgba(12,12,14,0.98) 100%)' }}
      >
        {ev.tag && (
          <span className="font-mono text-[0.56rem] font-bold tracking-[0.14em] uppercase text-white/45 mb-1.5">
            {ev.tag}
          </span>
        )}
        <h4 className="font-sans font-extrabold text-white text-[0.95rem] mb-1.5 leading-snug">
          {ev.title}
        </h4>
        <p className="text-white/65 text-[0.78rem] leading-relaxed">{ev.blurb}</p>
        {ev.link && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.56rem] font-bold tracking-[0.12em] uppercase text-white/50 mt-2.5">
            <Instagram className="w-3.5 h-3.5" aria-hidden />
            {copy.viewInstagramLabel}
          </span>
        )}
      </div>
    </>
  );

  const className = "group relative block rounded-xl overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  const style = ev.posterImage
    ? { aspectRatio: '3 / 4', backgroundColor: '#050505' }
    : { aspectRatio: '3 / 4', background: ev.posterGradient };

  if (ev.link) {
    return (
      <a href={ev.link} target="_blank" rel="noopener noreferrer" className={className} style={style} aria-label={`${ev.title} — view post on Instagram`}>
        {content}
      </a>
    );
  }
  return (
    <div className={className} style={style} tabIndex={0}>
      {content}
    </div>
  );
}

function EventPosters({ club, content }: { club: Club; content: Content }) {
  if (!club.events?.length) return null;
  const hasRealArt = club.events.some((ev) => ev.posterImage);
  const hasRealLinks = club.events.some((ev) => ev.link);
  return (
    <section className="bg-ink border-t border-white/06">
      <div className="w-full px-4 md:px-10 lg:px-16 max-w-[1320px] mx-auto py-8 md:py-24">
        <Reveal preset="right" className="mb-3"><Eyebrow>{content.eventsEyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.05} className="mb-2">
          <SectionHeading>
            {content.eventsHeading}{' '}
            <span className="font-display italic font-medium text-warm">{content.eventsHeadingAccent}</span>
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.08} className="mb-6 md:mb-10">
          <p className="text-white/40 text-[0.85rem]">
            {hasRealArt
              ? content.eventsNote
              : hasRealLinks
                ? content.eventsNoteNoPosters
                : content.eventsNoteNoLinks}
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {club.events.map((ev, i) => (
            <Reveal key={ev.id} delay={0.05 * i}>
              <EventPosterTile ev={ev} content={content} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Memory lane — Purdue-style continuous horizontal photo marquee ──────────

// Cycled tile widths so the strip reads as a mosaic of different photo shapes,
// not a uniform grid — matches the varied-width tiles in the reference design.
const MARQUEE_TILE_WIDTHS = [260, 200, 320, 230, 280, 210, 300, 240];
const MARQUEE_TILE_HEIGHT = 168;

function MarqueeRow({
  images,
  reverse,
  duration,
  paused,
}: {
  images: ClubMemoryImage[];
  reverse: boolean;
  duration: number;
  paused: boolean;
}) {
  // Doubled so translateX(-50%) loops seamlessly with no visible seam.
  const tiles = [...images, ...images];
  return (
    <div className="overflow-hidden">
      <div
        className="marquee-track flex gap-3 w-max"
        style={{
          animationName: 'marquee-x',
          animationDuration: `${duration}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationDirection: reverse ? 'reverse' : 'normal',
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {tiles.map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            className="relative flex-shrink-0 rounded-xl overflow-hidden"
            style={{ height: MARQUEE_TILE_HEIGHT, width: MARQUEE_TILE_WIDTHS[i % MARQUEE_TILE_WIDTHS.length] }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="320px"
              quality={68}
              loading={i < images.length ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function MemoryLane({ images, clubShortName, content }: { images: ClubMemoryImage[]; clubShortName: string; content: Content }) {
  const [paused, setPaused] = useState(false);
  if (images.length === 0) return null;

  const rowA = images;
  const rowB = [...images].reverse();

  return (
    <section className="bg-ink border-t border-white/06">
      <div className="w-full px-4 md:px-10 lg:px-16 max-w-[1320px] mx-auto py-8 md:py-24">
        <Reveal preset="right" className="mb-3"><Eyebrow>{content.memoryEyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.05} className="mb-6 md:mb-10">
          <SectionHeading>
            {content.memoryHeading}{' '}
            <span className="font-display italic font-medium text-warm">{clubShortName}</span>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative rounded-2xl overflow-hidden py-1" style={{ backgroundColor: '#000' }}>
            <div className="flex flex-col gap-3">
              <MarqueeRow images={rowA} reverse={false} duration={34} paused={paused} />
              {rowB.length > 1 && <MarqueeRow images={rowB} reverse duration={40} paused={paused} />}
            </div>

            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play memory lane' : 'Pause memory lane'}
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white transition-colors z-10 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              style={{ backgroundColor: 'rgba(12,12,14,0.7)', backdropFilter: 'blur(6px)' }}
            >
              {paused ? <Play className="w-4 h-4" aria-hidden /> : <Pause className="w-4 h-4" aria-hidden />}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Floating "Join" CTA — persistent, bottom-right ────────────────────────────

function JoinFloatingButton({ url, external, label }: { url: string; external: boolean; label: string }) {
  return (
    <a
      href={url}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="fixed z-40 inline-flex items-center gap-2 rounded-full font-sans font-bold text-black text-[0.85rem] px-5 py-3.5 transition-transform hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      style={{
        right: '1.5rem',
        bottom: '1.5rem',
        background: '#ffffff',
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
      }}
    >
      {label}
      <ArrowUpRight className="w-4 h-4" aria-hidden />
    </a>
  );
}

// ─── Page root ──────────────────────────────────────────────────────────────

export default function ClubDetail({ club, content }: { club: Club; content: Content }) {
  const accent = categoryAccent(club.category);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative bg-ink overflow-hidden" style={{ height: 'min(560px, 68vh)' }}>
        {club.image && (
          <Image
            src={club.image}
            alt={club.name}
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
            quality={75}
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(12,12,14,0.35) 0%, rgba(12,12,14,0.75) 55%, #0c0c0e 100%)' }}
        />

        {/* Club logo — small badge tucked in the top-right corner, with the
            member count sitting right below it */}
        {club.logo && (
          <div className="absolute z-10 top-5 right-5 md:top-7 md:right-8 flex flex-col items-end gap-2">
            <Reveal preset="fade" delay={0.6}>
              <Image
                src={club.logo}
                alt={`${club.name} logo`}
                width={1104}
                height={435}
                className="h-auto object-contain"
                style={{ width: 'clamp(100px, 13vw, 190px)' }}
              />
            </Reveal>
            {club.members && (
              <Reveal preset="fade" delay={0.7}>
                <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-[0.1em] uppercase text-white/60">
                  <Users className="w-4 h-4" aria-hidden style={{ color: accent }} />
                  {club.members} {content.membersWord}
                </span>
              </Reveal>
            )}
          </div>
        )}

        <div className="relative z-10 h-full flex flex-col w-full px-6 md:px-10 lg:px-16 max-w-[1320px] mx-auto py-8 md:py-12">
          <Reveal preset="right">
            <Link
              href="/campus/clubs"
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-bold tracking-[0.18em] uppercase text-white/55 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden />
              {content.allClubsLabel}
            </Link>
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <span
              className="inline-flex items-center px-3 py-1.5 rounded-full font-mono text-[0.6rem] font-bold tracking-[0.16em] uppercase text-white"
              style={{ backgroundColor: accent }}
            >
              {club.category}
            </span>
          </Reveal>

          {/* Title — grid columns sized to each word's own content width,
              so "Club" (col 2, row 2) starts exactly where shortName ends. */}
          <div className="flex-1 flex items-center justify-center">
            <div className="grid grid-cols-[max-content_max-content] overflow-hidden">
              <motion.h1
                initial={{ y: '-115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 15, mass: 1, delay: 0.15 }}
                className="col-start-1 row-start-1 font-sans font-black tracking-tighter-2 leading-[0.94]"
                style={{ fontSize: 'clamp(3.2rem, 7.5vw, 6.2rem)', color: 'rgba(255,255,255,0.9)' }}
              >
                {club.shortName}
              </motion.h1>
              <motion.p
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 15, mass: 1, delay: 0.42 }}
                className="col-start-2 row-start-2 font-display italic font-medium text-warm leading-[0.94]"
                style={{ fontSize: 'clamp(4.2rem, 10vw, 8.4rem)' }}
              >
                {content.titleWord}
              </motion.p>
            </div>
          </div>

          <Reveal delay={0.6} className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {club.members && !club.logo && (
              <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-[0.1em] uppercase text-white/60">
                <Users className="w-4 h-4" aria-hidden style={{ color: accent }} />
                {club.members} {content.membersWord}
              </span>
            )}
            {club.facultyCoordinator && (
              <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-[0.1em] uppercase text-white/60">
                <GraduationCap className="w-4 h-4" aria-hidden style={{ color: accent }} />
                {club.facultyCoordinator}
              </span>
            )}
            {club.studentLead && (
              <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-[0.1em] uppercase text-white/60">
                <UserRound className="w-4 h-4" aria-hidden style={{ color: accent }} />
                {club.studentLead}
              </span>
            )}
          </Reveal>
        </div>
      </section>

      <AboutSection club={club} content={content} />
      <EventPosters club={club} content={content} />
      {club.memoryLane && club.memoryLane.length > 0 && (
        <MemoryLane images={club.memoryLane} clubShortName={club.shortName} content={content} />
      )}

      {/* ── Closing CTA ── */}
      <section className="bg-ink border-t border-white/06">
        <div className="w-full px-4 md:px-10 lg:px-16 max-w-[900px] mx-auto py-8 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-8">
            <div>
              <h2
                className="font-sans font-black tracking-tighter-2 leading-[1.05] text-white"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
              >
                {content.closingHeading}{' '}
                <span className="font-display italic font-medium text-warm">
                  {withClub(content.closingHeadingAccent, club)}
                </span>
              </h2>
              <p className="mt-4 text-white/45 leading-relaxed max-w-[480px]">
                {content.closingText}
              </p>
            </div>
            <Link
              href={club.joinUrl ?? content.exploreLink}
              target={club.joinUrl ? '_blank' : undefined}
              rel={club.joinUrl ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border font-sans font-bold text-[0.9rem] text-white hover:bg-white/06 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white flex-shrink-0"
              style={{ borderColor: 'rgba(255,255,255,0.14)' }}
            >
              {club.joinUrl ? withClub(content.joinLabel, club) : content.exploreLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <JoinFloatingButton
        url={club.joinUrl ?? content.exploreLink}
        external={Boolean(club.joinUrl)}
        label={withClub(content.joinLabel, club)}
      />
    </>
  );
}
