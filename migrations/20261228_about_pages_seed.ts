import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

import { DEFAULT_AWARDS, DEFAULT_LEADERS, DEFAULT_MILESTONES, DEFAULT_RANKING_STATS } from '../lib/content/about-data'

/**
 * Puts what the About pages show today (rankings cards, awards, timeline,
 * founder messages) into the admin so each can be edited, replaced, removed or
 * joined by new ones there.
 *
 * A list is seeded only while it is empty, so a re-run changes nothing and an
 * edit made in the admin is never overwritten.
 */
type Seed = { slug: string; field: string; rows: readonly { id: string; [k: string]: unknown }[] }

const SEEDS: Seed[] = [
  { slug: 'about-rankings-awards', field: 'stats', rows: DEFAULT_RANKING_STATS },
  { slug: 'about-rankings-awards', field: 'awards', rows: DEFAULT_AWARDS },
  { slug: 'about-timeline', field: 'milestones', rows: DEFAULT_MILESTONES },
  { slug: 'about-legacy', field: 'leaders', rows: DEFAULT_LEADERS },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const bySlug = new Map<string, Record<string, unknown>>()
  for (const { slug, field, rows } of SEEDS) {
    const data = bySlug.get(slug) ?? {}
    const current = (await payload.findGlobal({ slug: slug as never, depth: 0, overrideAccess: true, req })) as Record<string, unknown>
    const have = current[field]
    if (Array.isArray(have) && have.length) continue
    data[field] = rows.map(({ id, ...row }) => ({ ...row, itemId: id }))
    bySlug.set(slug, data)
  }
  for (const [slug, data] of bySlug) {
    await payload.updateGlobal({
      slug: slug as never,
      data: { ...data, _status: 'published' } as never,
      depth: 0,
      overrideAccess: true,
      req,
    })
    payload.logger.info(`about pages: seeded ${Object.keys(data).join(', ')} on ${slug}`)
  }
}

// The lists are ordinary CMS content from here on; nothing to undo.
export async function down(_: MigrateDownArgs): Promise<void> {}
