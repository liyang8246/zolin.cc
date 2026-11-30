import { queryCollection } from '@nuxt/content/server'
import { defineHandler } from 'nuxt/server'

// @nuxt/content 3 仍要 h3 v1 的 event, 与 nuxt/server 的 RequestEvent 不一致
type ContentEvent = Parameters<typeof queryCollection>[0]

export default defineHandler(async (event) => {
  const items = await queryCollection(event as unknown as ContentEvent, 'jots')
    .select('title', 'tags', 'hash', 'date')
    .order('date', 'DESC')
    .all()
  return items.map(item => ({ ...item, tags: item.tags || [] }))
})
