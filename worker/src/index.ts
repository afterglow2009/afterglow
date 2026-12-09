import type { Env } from './types'
import { corsHeaders, errorResponse } from './cors'
import { healthRoute } from './routes/health'
import { whoamiRoute } from './routes/whoami'
import { unlockRoute } from './routes/unlock'

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const origin = request.headers.get('Origin')
    const cors = corsHeaders(env, origin)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }

    let res: Response
    try {
      const route = `${request.method} ${url.pathname}`
      switch (route) {
        case 'GET /api/health':
          res = healthRoute()
          break
        case 'GET /api/auth/whoami':
          res = await whoamiRoute(request, env)
          break
        case 'POST /api/her-chapter/unlock':
          res = await unlockRoute(request, env)
          break
        default:
          res = errorResponse('Not found', 404)
      }
    } catch (err) {
      console.error('[worker] unhandled:', err)
      res = errorResponse('Server error', 500)
    }

    const headers = new Headers(res.headers)
    Object.entries(cors).forEach(([k, v]) => headers.set(k, v as string))
    return new Response(res.body, { status: res.status, headers })
  },
}