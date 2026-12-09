import type { Env } from './types'

export function corsHeaders(env: Env, origin: string | null): HeadersInit {
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim())
  const isAllowed = origin && allowed.includes(origin)

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : allowed[0] ?? '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Chapter-Session',
    'Access-Control-Max-Age': '3600',
    Vary: 'Origin',
  }
}

export function jsonResponse(
  data: unknown,
  init: { status?: number; headers?: HeadersInit } = {},
): Response {
  return new Response(JSON.stringify(data), {
    status: init.status ?? 200,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })
}

export function errorResponse(message: string, status: number, extra?: HeadersInit): Response {
  return jsonResponse({ error: message }, { status, headers: extra })
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}