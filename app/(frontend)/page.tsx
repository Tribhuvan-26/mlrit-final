import { resolveAssetUrl } from '@/lib/cdn/url';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Achievements from '@/components/sections/Achievements';
import WhyMLRIT from '@/components/sections/WhyMLRIT';
import SuccessStories from '@/components/sections/SuccessStories';
import Programs from '@/components/sections/Programs';
import Placements from '@/components/sections/Placements';
import Events from '@/components/sections/Events';
import Testimonials from '@/components/sections/Testimonials';
import type { AutoData } from '@/lib/content/auto';
import type { SectionKey } from '@/lib/content/sections';
import {
  HOME_ACHIEVEMENTS,
  HOME_EVENTS,
  HOME_HERO,
  HOME_PLACEMENTS,
  HOME_PROGRAMS,
  HOME_STATS,
  HOME_TESTIMONIALS,
  HOME_WHY,
} from '@/lib/content/pages/site-data-home';

const isFilled = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

/**
 * Copy for one CMS section. Returns {} on any failure — missing env vars,
 * network error, no row, or a row missing any required field — and the section
 * component falls back to its own hardcoded defaults. Every field is required
 * together so a partial row can never mix CMS text with fallback text. Imported
 * dynamically because lib/supabase.ts throws at module scope when its env vars
 * are absent, which a top-level import could not catch.
 */
async function getSectionCopy<K extends string, O extends string = never, A extends string = never>(
  section: string,
  fields: readonly K[],
  optional: readonly O[] = [] as readonly O[],
  arrays: readonly A[] = [] as readonly A[]
): Promise<Partial<Record<K | O, string>> & Partial<Record<A, unknown[]>>> {
  try {
    const { getSection } = await import('@/lib/content/client');
    const row = await getSection('home', section);
    const content = (row?.content ?? {}) as Record<string, unknown>;

    if (fields.every((field) => isFilled(content[field]))) {
      const required = fields.map((field) => [field, content[field] as string] as const);
      // Optional fields (media) are carried through only when populated; an
      // empty one means "nothing uploaded", and the component's own default wins.
      const extras = optional
        .filter((field) => isFilled(content[field]))
        .map((field) => [field, content[field] as string] as const);

      // Gallery fields are arrays, not strings; carried through only when
      // non-empty so an empty gallery leaves the component's fallback in place.
      const lists = arrays
        .filter((field) => Array.isArray(content[field]) && (content[field] as unknown[]).length > 0)
        .map((field) => [field, content[field] as unknown[]] as const);

      return Object.fromEntries([...required, ...extras, ...lists]) as Partial<
        Record<K | O, string>
      > &
        Partial<Record<A, unknown[]>>;
    }
  } catch {
    // fall through to the defaults baked into the component
  }
  return {};
}

/**
 * One list field (gallery or repeater) from any section. Kept separate from
 * getSectionCopy, which is hardcoded to the 'home' page slug and to string
 * fields. An empty array means "nothing saved", which every consuming component
 * reads as "use my bundled fallback".
 */
async function getListField(page: string, section: string, field: string): Promise<unknown[]> {
  try {
    const { getSection } = await import('@/lib/content/client');
    const row = await getSection(page, section);
    const value = (row?.content as Record<string, unknown> | undefined)?.[field];
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

/** The rest of a section's copy; the bundled text when the CMS cannot be loaded. */
async function getText<T extends AutoData>(key: SectionKey, data: T): Promise<T> {
  try {
    const { getPageData } = await import('@/lib/content/page-data');
    return await getPageData(key, data);
  } catch {
    return data;
  }
}

const HEADLINE_FIELDS = ['headlineLead', 'headlineAccent', 'body'] as const;

export const revalidate = 60;

export default async function HomePage() {
  // Fetched together so one slow section cannot serialise behind another.
  const [
    hero,
    achievements,
    programs,
    whyMlrit,
    successStories,
    testimonials,
    recruiterLogos,
    stats,
    placementStats,
    placementHeadline,
    eventSlides,
    heroText,
    statsText,
    achievementsText,
    whyText,
    programsText,
    placementsText,
    testimonialsText,
    eventsText,
  ] = await Promise.all([
    getSectionCopy('hero', HEADLINE_FIELDS, ['film', 'poster'] as const),
    getSectionCopy('achievements', HEADLINE_FIELDS, [], ['logos', 'ranks'] as const),
    getSectionCopy('programs', HEADLINE_FIELDS, [], ['ug', 'pg'] as const),
    // Only `body` is required here. The row predates the redesign's split
    // headline, so demanding the new fields would fail the all-or-nothing gate
    // and silently drop copy an editor had already saved. Each of these falls
    // back independently inside the component anyway.
    getSectionCopy(
      'why-mlrit',
      ['body'] as const,
      ['headlineLead', 'headlineAccent', 'headlineTail', 'footnote', 'video'] as const
    ),
    getSectionCopy(
      'success-stories',
      ['eyebrow', 'headingLead', 'headingAccent'] as const,
      [],
      ['cards'] as const
    ),
    getSectionCopy(
      'testimonials',
      ['eyebrow', 'headingLead', 'headingAccent', 'body'] as const,
      [],
      ['people'] as const
    ),
    // Shared with /placements/recruiters — one field, both consumers.
    getListField('placements', 'recruiters', 'logos'),
    // List-only sections have no required text, so they are read as bare list
    // fields rather than through getSectionCopy's all-or-nothing text gate.
    getListField('home', 'stats', 'stats'),
    getListField('home', 'placements', 'stats'),
    // Headline figure lives on the same section but is plain text, not a list.
    getSectionCopy('placements', [] as const, ['highest', 'highestUnit'] as const),
    getListField('home', 'events', 'slides'),
    getText('home/hero', HOME_HERO),
    getText('home/stats', HOME_STATS),
    getText('home/achievements', HOME_ACHIEVEMENTS),
    getText('home/why-mlrit', HOME_WHY),
    getText('home/programs', HOME_PROGRAMS),
    getText('home/placements', HOME_PLACEMENTS),
    getText('home/testimonials', HOME_TESTIMONIALS),
    getText('home/events', HOME_EVENTS),
  ]);

  return (
    <>
      {/* Media resolves here for the server render; the components resolve
          again for live-preview drafts, which is idempotent. */}
      <Hero text={heroText} {...hero} film={resolveAssetUrl(hero.film)} poster={resolveAssetUrl(hero.poster)} />
      <Stats text={statsText} stats={stats} />
      {/* New order: Accreditations → Why MLRIT → Success Stories THEN Programs */}
      <Achievements text={achievementsText} {...achievements} />
      <WhyMLRIT text={whyText} {...whyMlrit} />
      <SuccessStories {...successStories} />
      <Programs text={programsText} {...programs} />
      <Placements text={placementsText} logos={recruiterLogos} stats={placementStats} {...placementHeadline} />
      <Testimonials text={testimonialsText} {...testimonials} />
      <Events text={eventsText} slides={eventSlides} />
    </>
  );
}
