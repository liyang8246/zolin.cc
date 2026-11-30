import { queryCollection } from '@nuxt/content/server'
import { createError, defineHandler, getRouterParam } from 'nuxt/server'

// @nuxt/content 3 仍要 h3 v1 的 event, 与 nuxt/server 的 RequestEvent 不一致
type ContentEvent = Parameters<typeof queryCollection>[0]

export default defineHandler(async (event) => {
  const hash = getRouterParam(event, 'hash') || ''
  const contentEvent = event as unknown as ContentEvent
  const jot = await queryCollection(contentEvent, 'jots').where('hash', '=', hash).first()
  const doc = jot ?? await queryCollection(contentEvent, 'posts').where('hash', '=', hash).first()
  if (!doc)
    throw createError({ status: 404, statusText: 'Page Not Found' })
  // value 转 unknown[] 切断递归 AST 类型, 否则客户端推导 TS2589
  return { ...doc, body: { ...doc.body, value: doc.body.value as unknown[] } }
})
