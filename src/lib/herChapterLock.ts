interface ChapterSessionRecord {
  slug: string
  sessionToken: string
  savedAt: number
}

const KEY = 'afterglow:her-chapter-session'

function read(): ChapterSessionRecord | null {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as ChapterSessionRecord
  } catch {
    return null
  }
}

function write(record: ChapterSessionRecord): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(record))
  } catch {
    /* ignore */
  }
}

export function getChapterSession(): ChapterSessionRecord | null {
  return read()
}

export function getActiveChapterSlug(): string | null {
  return read()?.slug ?? null
}

export function isChapterUnlocked(slug: string): boolean {
  return read()?.slug === slug
}

export function saveChapterSession(slug: string, sessionToken: string): void {
  write({ slug, sessionToken, savedAt: Date.now() })
}

export function logoutChapter(): void {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}