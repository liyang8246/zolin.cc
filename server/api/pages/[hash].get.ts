import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const hash = getRouterParam(event, 'hash') || ''
  const jot = await queryCollection(event, 'jots').where('hash', '=', hash).first()
  const doc = jot ?? await queryCollection(event, 'posts').where('hash', '=', hash).first()
  if (!doc)
    throw createError({ status: 404, statusText: 'Page Not Found' })
  // value 转 unknown[] 切断递归 AST 类型, 否则客户端推导 TS2589
  return { ...doc, body: { ...doc.body, value: doc.body.value as unknown[] } }
})
