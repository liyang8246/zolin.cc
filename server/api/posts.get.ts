import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const limit = Number(getQuery(event).limit)
  const query = queryCollection(event, 'posts')
    .select('title', 'tags', 'hash', 'date')
    .order('date', 'DESC')
  const items = await (limit > 0 ? query.limit(limit) : query).all()
  return items.map(item => ({ ...item, tags: item.tags || [] }))
})
