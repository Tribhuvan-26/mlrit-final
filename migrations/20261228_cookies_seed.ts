import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

import { DEFAULT_COOKIES } from '../lib/content/cookies-data'

/**
 * Puts the cookie list the /cookies page shows into the admin. Seeded only while
 * the list is empty, so a re-run changes nothing and an admin edit is kept.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const current = (await payload.findGlobal({ slug: 'site-cookies', depth: 0, overrideAccess: true, req })) as {
    cookies?: unknown[] | null
  }
  if (current.cookies?.length) return
  await payload.updateGlobal({
    slug: 'site-cookies',
    data: { cookies: DEFAULT_COOKIES.map(({ id, ...row }) => ({ ...row, itemId: id })), _status: 'published' } as never,
    depth: 0,
    overrideAccess: true,
    req,
  })
}

// Ordinary CMS content from here on; nothing to undo.
export async function down(_: MigrateDownArgs): Promise<void> {}
