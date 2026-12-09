import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useChapter } from '@/hooks/useChapter'
import { formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import type { Letter } from '@/types/content'

export function LettersPage() {
  const { chapter } = useChapter()
  const [open, setOpen] = useState<Letter | null>(null)

  if (!chapter) return null

  const sorted = [...chapter.letters].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader
        eyebrow={`Her Chapter · ${chapter.name}`}
        title="Surat-surat"
        description="Ditulis untuk dibaca pelan-pelan."
      />

      <div className="mt-12 space-y-4">
        {sorted.map((letter, i) => (
          <RevealOnScroll key={letter.id} delay={i * 0.04}>
            <button
              type="button"
              onClick={() => setOpen(letter)}
              className="block w-full text-left"
            >
              <GlassCard variant="interactive" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-rose-200/20 bg-rose-200/5 text-lg text-rose-200">
                    ✉
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-widest text-rose-200/60">
                      {formatDateID(letter.date)}
                      {letter.category && ` · ${letter.category}`}
                    </p>
                    <h3 className="mt-1 font-display text-xl text-rose-50">
                      {letter.title}
                    </h3>
                    {letter.description && (
                      <p className="mt-1 text-sm italic text-rose-100/50">
                        {letter.description}
                      </p>
                    )}
                  </div>
                  <span className="text-xl text-rose-200/40">→</span>
                </div>
              </GlassCard>
            </button>
          </RevealOnScroll>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-[#0d0512]/85 backdrop-blur-md"
              onClick={() => setOpen(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 h-10 w-10 rounded-full border border-white/15 bg-white/[0.06] text-lg text-rose-50 backdrop-blur-md hover:bg-white/[0.12]"
            >
              ×
            </button>
            <motion.div
              className="relative z-[1] max-h-[85vh] w-full max-w-2xl overflow-y-auto"
              style={{ perspective: 1400 }}
            >
              <motion.article
                initial={{ rotateX: -90, opacity: 0, y: 40 }}
                animate={{ rotateX: 0, opacity: 1, y: 0 }}
                exit={{ rotateX: -20, opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformPerspective: 1400,
                  transformOrigin: 'top center',
                }}
                className="relative rounded-2xl bg-gradient-to-br from-[#fdf6ec] via-[#fbf0e0] to-[#f5e6d3] p-8 shadow-2xl sm:p-12"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#b89968]/30" />
                  <span className="text-xs tracking-[0.4em] text-[#b89968]/60">
                    ✉
                  </span>
                  <span className="h-px flex-1 bg-[#b89968]/30" />
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#8b6f47]/70">
                  {formatDateID(open.date)}
                </p>
                <h2 className="mt-3 font-display text-3xl leading-tight text-[#2a1e14] sm:text-4xl">
                  {open.title}
                </h2>
                <div className="mt-6 space-y-4 whitespace-pre-line font-serif text-lg leading-relaxed text-[#3d2d1f]/85">
                  {open.content}
                </div>
                <div className="mt-10 flex justify-end">
                  <p className="font-serif text-xl italic text-[#3d2d1f]/70">
                    — untukmu.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#b89968]/30" />
                  <span className="text-xs tracking-[0.4em] text-[#b89968]/60">
                    ✦
                  </span>
                  <span className="h-px flex-1 bg-[#b89968]/30" />
                </div>
              </motion.article>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}