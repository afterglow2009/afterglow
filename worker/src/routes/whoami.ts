import type { Env } from '../types'
import { jsonResponse, errorResponse, HttpError } from '../cors'
import { requireAuth } from '../auth'

export async function whoamiRoute(request: Request, env: Env): Promise<Response> {
  try {
    const auth = await requireAuth(request, env)
    return jsonResponse({ uid: auth.uid, email: auth.email ?? null })
  } catch (err) {
    if (err instanceof HttpError) return errorResponse(err.message, err.status)
    return errorResponse('Server error', 500)
  }
}