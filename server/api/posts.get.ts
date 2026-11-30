import { queryCollection } from '@nuxt/content/server'
import { defineHandler, getQuery } from 'nuxt/server'

// @nuxt/content 3 仍要 h3 v1 的 event, 与 nuxt/server 的 RequestEvent 不一致
type ContentEvent = Parameters<typeof queryCollection>[0]

export default defineHandler(async (event) => {
  const limit = Number(getQuery(event).limit)
  const query = queryCollection(event as unknown as ContentEvent, 'posts')
    .select('title', 'tags', 'hash', 'date')
    .order('date', 'DESC')
  const items = await (limit > 0 ? query.limit(limit) : query).all()
  return items.map(item => ({ ...item, tags: item.tags || [] }))
})
