import { jsonResponse } from '../cors'

export function healthRoute(): Response {
  return jsonResponse({ ok: true, time: new Date().toISOString() })
}