import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import type { GalleryItem } from '@/types/content'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { formatDateID } from '@/lib/content'

interface Props {
  items: GalleryItem[]
  initialIndex: number
  onClose: () => void
}

/** Rasio lebar/tinggi — harus selaras dengan MediaThumb. */
const ASPECT_RATIO: Record<GalleryItem['aspect'], number> = {
  landscape: 16 / 9,
  square: 1,
  portrait: 3 / 4,
}

export function Lightbox({ items, initialIndex, onClose }: Props) {
  const [index, setIndex] = useState(initialIndex)
  const current = items[index]

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % items.length)
  }, [items.length])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length)
  }, [items.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [next, prev, onClose])

  if (!current) return null

  const ratio = ASPECT_RATIO[current.aspect]

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute inset-0 bg-deep-space/85 backdrop-blur-md"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full border border-white/15 bg-white/[0.06] text-starlight text-lg backdrop-blur-md hover:bg-white/[0.12]"
        >
          ×
        </button>

        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full border border-white/15 bg-white/[0.06] text-starlight text-xl backdrop-blur-md hover:bg-white/[0.12]"
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full border border-white/15 bg-white/[0.06] text-starlight text-xl backdrop-blur-md hover:bg-white/[0.12]"
        >
          ›
        </button>

        <motion.div
          key={current.id}
          className="relative z-[1] w-full max-w-4xl"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Media container: tinggi maksimum 70vh, lebar dihitung dari rasio */}
          <div
            className="mx-auto overflow-hidden rounded-xl"
            style={{
              aspectRatio: ratio,
              maxHeight: '70vh',
              width: `min(100%, calc(70vh * ${ratio}))`,
            }}
          >
            <MediaThumb
              category={current.category}
              aspect={current.aspect}
              isVideo={current.mime_type.startsWith('video/')}
              label={current.title}
              className="!aspect-auto h-full w-full"
            />
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xl text-starlight">{current.title}</p>
              {current.caption && (
                <p className="mt-1 text-sm text-starlight/60">{current.caption}</p>
              )}
              <p className="mt-1 text-xs text-starlight/40">{formatDateID(current.date)}</p>
            </div>
            <p className="text-xs text-starlight/40 whitespace-nowrap">
              {index + 1} / {items.length}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}