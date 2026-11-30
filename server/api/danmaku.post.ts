import type { NewDanmaku } from '#shared/types/schema'
import { db, schema } from 'hub:db'
import { defineHandler, readBody } from 'nuxt/server'

export default defineHandler(async (event) => {
  const danmaku = await readBody(event) as NewDanmaku
  return await db.insert(schema.danmaku).values(danmaku).returning()
})
