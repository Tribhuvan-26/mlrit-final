'use client';

import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Twitter, Youtube, Github, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Testimonial {
  name: string;
  title: string;
  description: string;
  /** Cloudinary or external MP4. Will autoplay muted + loop. */
  videoUrl: string;
  /** Optional poster shown until the first frame paints */
  poster?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  youtubeUrl?: string;
  githubUrl?: string;
}

// Default clips (public/videos/voice-*.mp4). Captions are generic until the
// speakers' names are confirmed — edit them in the admin.
export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Shravya',
    title: 'Placed at Infosys · MLRIT Placements',
    description:
      'Practised on CodeChef and LeetCode, built strong fundamentals in DBMS, Java and OS, and backed it with hands-on projects — including a stock market predictor using machine learning.',
    videoUrl: '/videos/voice-1.mp4',
  },
  {
    name: 'CSE Student',
    title: 'Computer Science & Engineering · Internship Selection',
    description:
      'Selected for a bank-sponsored apprenticeship programme, thanks to the Training & Placement Cell’s resume building and mock interviews, and supportive CSE faculty. “MLRIT has provided the perfect balance between academics and career preparation.”',
    videoUrl: '/videos/voice-2.mp4',
  },
  {
    name: 'Placed Student',
    title: 'Campus to Corporate · Industry-Ready Placements',
    description:
      'Credits the Training & Placement Cell and the department for the intensive training that led to this opportunity.',
    videoUrl: '/videos/voice-3.mp4',
  },
];

export interface TestimonialCarouselProps {
  className?: string;
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ className, testimonials }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const desktopVid = useRef<HTMLVideoElement | null>(null);
  const mobileVid  = useRef<HTMLVideoElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  // Nothing loads or rotates until the carousel is near the viewport.
  const [inView, setInView] = useState(false);
  const inViewRef = useRef(false);
  const mutedRef = useRef(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      inViewRef.current = e.isIntersecting;
      setInView(e.isIntersecting);
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The CMS can shorten this list while the carousel is mounted, and
  // currentIndex is state that survives that — it would then index past the
  // end and `current.name` would blank the section. Clamp for the render that
  // happens before the effect can reset the state.
  const safeIndex = Math.min(currentIndex, testimonials.length - 1);
  const current = testimonials[safeIndex];

  useEffect(() => {
    setCurrentIndex((i) => (i >= testimonials.length ? 0 : i));
  }, [testimonials.length]);

  // Keep refs in sync so the mount callback below can read current values
  // without being re-created on every render.
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  // Called when a video element mounts (AnimatePresence creates a new element
  // per slide after the exit animation completes). Play immediately if the
  // carousel is in view and the element is actually visible.
  const playVideo = (v: HTMLVideoElement | null) => {
    if (!v || !inViewRef.current) return;
    if (v.offsetParent === null) return;
    v.muted = mutedRef.current;
    v.load();
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };

  const desktopRefCallback = (v: HTMLVideoElement | null) => {
    desktopVid.current = v;
    playVideo(v);
  };

  const mobileRefCallback = (v: HTMLVideoElement | null) => {
    mobileVid.current = v;
    playVideo(v);
  };

  // Pause/resume in response to inView changes, and apply mute toggles to
  // whichever video is currently mounted.
  useEffect(() => {
    inViewRef.current = inView;
    [desktopVid.current, mobileVid.current].forEach((v) => {
      if (!v) return;
      if (!inView) { v.pause(); return; }
      if (v.offsetParent === null) return;
      v.muted = muted;
      if (v.paused) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      }
    });
  }, [muted, inView]);

  const startClip = (e: SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (!inViewRef.current || v.offsetParent === null) return;
    v.currentTime = 0;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };

  // Advance when the clip finishes, not on a timer: these are 30-60 s
  // testimonials, and a short timer cut every one off after a few seconds.
  // A clip that fails to load is skipped after 4 s so the carousel never sticks.
  const advance = () => {
    if (testimonials.length > 1) setCurrentIndex((i) => (i + 1) % testimonials.length);
  };
  const onVideoError = () => { window.setTimeout(advance, 4000); };

  const handleNext = () => { setCurrentIndex((safeIndex + 1) % testimonials.length); };
  const handlePrev = () => { setCurrentIndex((safeIndex - 1 + testimonials.length) % testimonials.length); };

  const socialIcons = [
    { Icon: Linkedin, url: current.linkedinUrl, label: 'LinkedIn' },
    { Icon: Twitter,  url: current.twitterUrl,  label: 'Twitter'  },
    { Icon: Youtube,  url: current.youtubeUrl,  label: 'YouTube'  },
    { Icon: Github,   url: current.githubUrl,   label: 'GitHub'   },
  ];

  return (
    <div
      ref={rootRef}
      className={cn('w-full max-w-5xl mx-auto px-4', className)}
    >
      {/* DESKTOP — video left, card right, video overlaps card edge */}
      <div className="hidden md:flex relative items-center">
        {/* Video — sits on top of the card's left edge via z-10 */}
        <div className="w-[470px] h-[470px] rounded-3xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex-shrink-0 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.videoUrl}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <video
                ref={desktopRefCallback}
                className="w-full h-full object-cover"
                poster={current.poster}
                muted={muted}
                loop={testimonials.length < 2}
                autoPlay
                onLoadedData={startClip}
                onEnded={advance}
                onError={onVideoError}
                playsInline
                preload="metadata"
              >
                <source src={current.videoUrl} type="video/mp4" />
              </video>
            </motion.div>
          </AnimatePresence>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/45 backdrop-blur text-white grid place-items-center hover:bg-black/70 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Card — pulled left so video overlaps it, sits behind video */}
        <div className="bg-white dark:bg-card rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.18)] p-8 ml-[-80px] z-0 flex-1 border border-neutral-200/60">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-6 pl-20">
                <h2 className="font-sans text-2xl md:text-3xl font-extrabold tracking-tight !text-neutral-900 mb-2">
                  {current.name}
                </h2>
                <p className="font-mono text-[0.72rem] font-semibold tracking-[0.16em] uppercase !text-neutral-500">
                  {current.title}
                </p>
              </div>
              <p className="!text-neutral-700 leading-relaxed text-[1.02rem] mb-8 pl-20">
                {current.description}
              </p>
              <div className="flex space-x-3 pl-20">
                {socialIcons.map(({ Icon, url, label }) => (
                  <Link
                    key={label}
                    href={url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-neutral-900 dark:bg-white rounded-full flex items-center justify-center hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-all hover:scale-105"
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5 text-white dark:text-neutral-900" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* MOBILE */}
      <div className="md:hidden max-w-sm mx-auto text-center">
        <div className="w-full aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-3xl overflow-hidden mb-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.videoUrl + '_m'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <video
                ref={mobileRefCallback}
                className="w-full h-full object-cover"
                poster={current.poster}
                muted={muted}
                loop={testimonials.length < 2}
                autoPlay
                onLoadedData={startClip}
                onEnded={advance}
                onError={onVideoError}
                playsInline
                preload="metadata"
              >
                <source src={current.videoUrl} type="video/mp4" />
              </video>
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/45 backdrop-blur text-white grid place-items-center"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
        <div className="px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name + '_m'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="font-sans text-xl font-extrabold !text-white mb-1">
                {current.name}
              </h2>
              <p className="font-mono text-[0.7rem] tracking-[0.16em] uppercase !text-neutral-500 mb-6">
                {current.title}
              </p>
              <div className="flex justify-center gap-3">
                {socialIcons.map(({ Icon, url, label }) => (
                  <Link
                    key={label}
                    href={url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-neutral-900 dark:bg-white rounded-full flex items-center justify-center"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 text-white dark:text-neutral-900" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="w-12 h-12 rounded-full bg-white text-neutral-900 border border-neutral-300 shadow-md flex items-center justify-center hover:bg-neutral-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={cn(
                'h-2 rounded-full transition-all',
                i === safeIndex ? 'w-7 bg-neutral-900 dark:bg-white' : 'w-2 bg-neutral-400 dark:bg-white/40 hover:bg-neutral-600'
              )}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          aria-label="Next testimonial"
          className="w-12 h-12 rounded-full bg-white text-neutral-900 border border-neutral-300 shadow-md flex items-center justify-center hover:bg-neutral-100 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
