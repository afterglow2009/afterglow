import { getChapterBySlug, type ExChapter } from '@/data/herChapter'
import { getActiveChapterSlug } from '@/lib/herChapterLock'

export function useChapter(): {
  slug: string | null
  chapter: ExChapter | undefined
} {
  const slug = getActiveChapterSlug()
  const chapter = getChapterBySlug(slug ?? undefined)
  return { slug, chapter }
}