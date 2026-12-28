import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

import { CONTENT_SECTIONS, EXTRA_CONTENT, type SectionKey } from '../lib/content/sections'
import { toGlobalSlug } from '../payload/slug'
import { toPayloadData } from '../payload/transform'

/**
 * A section nobody has saved opens in the admin with its built-in content. One
 * that was saved before it gained new lists would show those lists empty, and
 * the first row added there would replace everything the page shows. This fills
 * them with what the page shows now. Lists that have rows are left alone.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const key of Object.keys(EXTRA_CONTENT)) {
    const slug = toGlobalSlug(key) as never
    const current = (await payload.findGlobal({ slug, depth: 0, overrideAccess: true, req })) as Record<string, unknown>
    if (!current.createdAt) continue // never saved

    const names = Object.keys(EXTRA_CONTENT[key].data)
    const empty = CONTENT_SECTIONS[key as SectionKey].fields.filter(
      (f) => f.type === 'repeater' && names.includes(f.name) && !(current[f.name] as unknown[] | undefined)?.length,
    )
    if (!empty.length) continue

    const [page, section] = key.split('/')
    const { data } = toPayloadData(page, section, Object.fromEntries(empty.map((f) => [f.name, f.defaultItems])))
    await payload.updateGlobal({ slug, data: { ...data, _status: 'published' } as never, depth: 0, overrideAccess: true, req })
    payload.logger.info(`${key}: filled ${empty.map((f) => f.name).join(', ')}`)
  }
}

// Ordinary CMS content from here on; nothing to undo.
export async function down(_: MigrateDownArgs): Promise<void> {}
