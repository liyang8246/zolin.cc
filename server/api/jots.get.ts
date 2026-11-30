import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const items = await queryCollection(event, 'jots')
    .select('title', 'tags', 'hash', 'date')
    .order('date', 'DESC')
    .all()
  return items.map(item => ({ ...item, tags: item.tags || [] }))
})
