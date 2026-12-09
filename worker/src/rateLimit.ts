import type { Env } from './types'

const WINDOW_SECONDS = 900
const MAX_ATTEMPTS = 5

interface AttemptRecord {
  count: number
  resetAt: number
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetInSeconds: number
}

export async function checkRateLimit(
  env: Env,
  key: string,
): Promise<RateLimitResult> {
  const now = Math.floor(Date.now() / 1000)
  const raw = await env.RATE_LIMIT_KV.get(key)
  let record: AttemptRecord | null = null
  if (raw) {
    try {
      record = JSON.parse(raw) as AttemptRecord
    } catch {
      record = null
    }
  }

  if (record && record.resetAt <= now) {
    record = null
  }

  if (!record) {
    const next: AttemptRecord = { count: 1, resetAt: now + WINDOW_SECONDS }
    await env.RATE_LIMIT_KV.put(key, JSON.stringify(next), {
      expirationTtl: WINDOW_SECONDS,
    })
    return {
      allowed: true,
      remaining: MAX_ATTEMPTS - 1,
      resetInSeconds: WINDOW_SECONDS,
    }
  }

  if (record.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: record.resetAt - now,
    }
  }

  record.count += 1
  const ttl = Math.max(record.resetAt - now, 1)
  await env.RATE_LIMIT_KV.put(key, JSON.stringify(record), {
    expirationTtl: ttl,
  })
  return {
    allowed: true,
    remaining: MAX_ATTEMPTS - record.count,
    resetInSeconds: ttl,
  }
}

export async function clearRateLimit(env: Env, key: string): Promise<void> {
  await env.RATE_LIMIT_KV.delete(key)
}