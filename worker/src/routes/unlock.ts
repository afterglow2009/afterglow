import type { Env, ChapterDoc } from '../types'
import { jsonResponse, errorResponse, HttpError } from '../cors'
import { Firestore } from '../firebase'
import { verifyPin } from '../pin'
import { checkRateLimit, clearRateLimit } from '../rateLimit'
import { signChapterSession } from '../session'

export async function unlockRoute(request: Request, env: Env): Promise<Response> {
  try {
    const body = (await request.json()) as { pin?: string }
    const pin = (body.pin ?? '').trim()
    if (!/^\d{4,6}$/.test(pin)) {
      return errorResponse('PIN harus 4–6 digit angka', 400)
    }

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    const ipHash = await sha256Hex(ip)
    const rateKey = `pin_attempt:${ipHash}`
    const rate = await checkRateLimit(env, rateKey)
    if (!rate.allowed) {
      return errorResponse(
        `Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil(rate.resetInSeconds / 60)} menit.`,
        429,
        { 'Retry-After': String(rate.resetInSeconds) },
      )
    }

    const db = new Firestore(env)
    const chapters = await db.list('her_chapters')

    let matched: ChapterDoc | null = null
    for (const doc of chapters) {
      const data = doc.data as unknown as ChapterDoc
      if (!data.pin_hash || !data.pin_salt) continue
      const ok = await verifyPin(pin, data.pin_salt, data.pin_hash)
      if (ok) {
        matched = data
        break
      }
    }

    if (!matched) {
      return errorResponse('PIN salah. Coba lagi.', 401)
    }

    await clearRateLimit(env, rateKey)
    const sessionToken = await signChapterSession(env, matched.slug)

    return jsonResponse({
      slug: matched.slug,
      name: matched.name,
      sessionToken,
    })
  } catch (err) {
    if (err instanceof HttpError) return errorResponse(err.message, err.status)
    console.error('[unlock] error:', err)
    return errorResponse('Server error', 500)
  }
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input)
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}