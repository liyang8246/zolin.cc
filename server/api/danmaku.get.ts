import type { Danmaku } from '#shared/types/schema'
import { db, schema } from 'hub:db'
import { defineHandler } from 'nuxt/server'

export default defineHandler(async (_event) => {
  return await db.select().from(schema.danmaku) as Danmaku[]
})
