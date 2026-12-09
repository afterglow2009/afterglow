import { SignJWT, jwtVerify } from 'jose'
import type { Env } from './types'

export interface ChapterSession {
  slug: string
  scope: 'chapter_viewer'
}

const ISSUER = 'afterglow-worker'
const AUDIENCE = 'afterglow-client'
const TTL_SECONDS = 30 * 60 // 30 menit

export async function signChapterSession(
  env: Env,
  slug: string,
): Promise<string> {
  const key = new TextEncoder().encode(env.WORKER_SESSION_SECRET)
  return new SignJWT({ slug, scope: 'chapter_viewer' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setExpirationTime(`${TTL_SECONDS}s`)
    .sign(key)
}

export async function verifyChapterSession(
  env: Env,
  token: string,
): Promise<ChapterSession | null> {
  try {
    const key = new TextEncoder().encode(env.WORKER_SESSION_SECRET)
    const { payload } = await jwtVerify(token, key, {
      issuer: ISSUER,
      audience: AUDIENCE,
    })
    if (payload.scope !== 'chapter_viewer' || typeof payload.slug !== 'string') {
      return null
    }
    return { slug: payload.slug, scope: 'chapter_viewer' }
  } catch {
    return null
  }
}