import { createRemoteJWKSet, jwtVerify } from 'jose'
import type { Env } from './types'
import { HttpError } from './cors'

const JWKS = createRemoteJWKSet(
  new URL(
    'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com',
  ),
)

export interface AuthContext {
  uid: string
  email?: string
}

export async function requireAuth(request: Request, env: Env): Promise<AuthContext> {
  const auth = request.headers.get('Authorization')
  if (!auth?.startsWith('Bearer ')) throw new HttpError(401, 'Missing bearer token')
  const token = auth.slice(7)
  if (!token) throw new HttpError(401, 'Empty token')

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: `https://securetoken.google.com/${env.FIREBASE_PROJECT_ID}`,
      audience: env.FIREBASE_PROJECT_ID,
    })
    if (typeof payload.sub !== 'string' || !payload.sub) {
      throw new Error('Token has no sub')
    }
    return { uid: payload.sub, email: payload.email as string | undefined }
  } catch {
    throw new HttpError(401, 'Invalid or expired token')
  }
}