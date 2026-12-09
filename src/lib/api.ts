import { getIdTokenOrNull } from './firebase'

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '')

if (!API_URL) {
  console.warn('[api] VITE_API_URL tidak diset. Semua panggilan API akan gagal.')
}

function base(): string {
  if (!API_URL) throw new Error('VITE_API_URL tidak diset')
  return API_URL
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

async function request<T>(
  path: string,
  init: RequestInit & { auth?: boolean } = {},
): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')

  if (init.auth) {
    const token = await getIdTokenOrNull()
    if (!token) throw new ApiError(401, 'Login diperlukan')
    headers.set('Authorization', `Bearer ${token}`)
  }

  const res = await fetch(`${base()}${path}`, { ...init, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new ApiError(res.status, data.error ?? `HTTP ${res.status}`)
  }
  return data as T
}

export interface UnlockResult {
  slug: string
  name: string
  sessionToken: string
}

export async function unlockHerChapter(pin: string): Promise<UnlockResult> {
  return request<UnlockResult>('/api/her-chapter/unlock', {
    method: 'POST',
    body: JSON.stringify({ pin }),
  })
}

export async function whoAmI(): Promise<{ uid: string; email: string | null }> {
  return request('/api/auth/whoami', { method: 'GET', auth: true })
}