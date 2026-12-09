import { importPKCS8, SignJWT } from 'jose'
import type { Env } from './types'

let cachedToken: { token: string; expiresAt: number } | null = null

async function getAccessToken(env: Env): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  if (cachedToken && cachedToken.expiresAt > now + 60) return cachedToken.token

  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT)
  const key = await importPKCS8(sa.private_key, 'RS256')

  const jwt = await new SignJWT({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
  })
    .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(key)

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Failed to get access token: ${res.status} ${text}`)
  }

  const data = (await res.json()) as { access_token: string; expires_in: number }
  cachedToken = { token: data.access_token, expiresAt: now + data.expires_in }
  return data.access_token
}

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { timestampValue: string }
  | { nullValue: null }
  | { mapValue: { fields: Record<string, FirestoreValue> } }
  | { arrayValue: { values: FirestoreValue[] } }

function encodeValue(v: unknown): FirestoreValue {
  if (v === null || v === undefined) return { nullValue: null }
  if (typeof v === 'string') return { stringValue: v }
  if (typeof v === 'boolean') return { booleanValue: v }
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }
  }
  if (v instanceof Date) return { timestampValue: v.toISOString() }
  if (Array.isArray(v)) return { arrayValue: { values: v.map(encodeValue) } }
  if (typeof v === 'object') {
    return {
      mapValue: {
        fields: Object.fromEntries(
          Object.entries(v as Record<string, unknown>).map(([k, val]) => [k, encodeValue(val)]),
        ),
      },
    }
  }
  throw new Error(`Cannot encode ${typeof v}`)
}

function decodeValue(v: FirestoreValue): unknown {
  if ('stringValue' in v) return v.stringValue
  if ('integerValue' in v) return Number(v.integerValue)
  if ('doubleValue' in v) return v.doubleValue
  if ('booleanValue' in v) return v.booleanValue
  if ('timestampValue' in v) return new Date(v.timestampValue)
  if ('nullValue' in v) return null
  if ('mapValue' in v) {
    return Object.fromEntries(
      Object.entries(v.mapValue.fields).map(([k, val]) => [k, decodeValue(val)]),
    )
  }
  if ('arrayValue' in v) return v.arrayValue.values.map(decodeValue)
  return null
}

export interface FirestoreDoc {
  id: string
  data: Record<string, unknown>
}

export class Firestore {
  constructor(private env: Env) {}

  private baseUrl(): string {
    return `https://firestore.googleapis.com/v1/projects/${this.env.FIREBASE_PROJECT_ID}/databases/(default)/documents`
  }

  async get(collection: string, id: string): Promise<FirestoreDoc | null> {
    const token = await getAccessToken(this.env)
    const res = await fetch(`${this.baseUrl()}/${collection}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.status === 404) return null
    if (!res.ok) throw new Error(`Firestore get failed: ${res.status}`)
    const doc = (await res.json()) as {
      name: string
      fields?: Record<string, FirestoreValue>
    }
    return {
      id: id,
      data: Object.fromEntries(
        Object.entries(doc.fields ?? {}).map(([k, v]) => [k, decodeValue(v)]),
      ),
    }
  }

  async list(collection: string): Promise<FirestoreDoc[]> {
    const token = await getAccessToken(this.env)
    const res = await fetch(`${this.baseUrl()}/${collection}?pageSize=100`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) throw new Error(`Firestore list failed: ${res.status}`)
    const json = (await res.json()) as {
      documents?: { name: string; fields?: Record<string, FirestoreValue> }[]
    }
    return (json.documents ?? []).map((doc) => ({
      id: doc.name.split('/').pop() ?? '',
      data: Object.fromEntries(
        Object.entries(doc.fields ?? {}).map(([k, v]) => [k, decodeValue(v)]),
      ),
    }))
  }

  async set(
    collection: string,
    id: string,
    data: Record<string, unknown>,
  ): Promise<void> {
    const token = await getAccessToken(this.env)
    const fields = Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, encodeValue(v)]),
    )
    const res = await fetch(`${this.baseUrl()}/${collection}/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    })
    if (!res.ok) throw new Error(`Firestore set failed: ${res.status}`)
  }
}