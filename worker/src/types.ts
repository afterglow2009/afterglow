export interface Env {
  FIREBASE_PROJECT_ID: string
  FIREBASE_SERVICE_ACCOUNT: string
  WORKER_SESSION_SECRET: string
  ALLOWED_ORIGINS: string
  RATE_LIMIT_KV: KVNamespace
}

export interface ChapterDoc {
  slug: string
  name: string
  pin_hash: string
  pin_salt: string
  updated_at: Date
}