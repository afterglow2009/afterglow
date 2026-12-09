import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useChapter } from '@/hooks/useChapter'
import { formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassModal } from '@/components/ui/GlassModal'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import type { JournalEntry } from '@/types/content'

export function ReflectionsPage() {
  const { chapter } = useChapter()
  const [open, setOpen] = useState<JournalEntry | null>(null)

  if (!chapter) return null

  const sorted = [...chapter.reflections].sort((a, b) =>
    a.date < b.date ? 1 : -1,
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader
        eyebrow={`Her Chapter · ${chapter.name}`}
        title="Refleksi & Final Chapter"
        description="Yang tinggal setelah semuanya dikatakan."
      />

      <section className="mt-12 space-y-4">
        {sorted.map((entry, i) => (
          <RevealOnScroll key={entry.id} delay={i * 0.05}>
            <button
              type="button"
              onClick={() => setOpen(entry)}
              className="block w-full text-left"
            >
              <GlassCard variant="interactive" className="p-6">
                <p className="text-xs uppercase tracking-widest text-rose-200/70">
                  {formatDateID(entry.date)}
                  {entry.mood && ` · ${entry.mood}`}
                </p>
                <h3 className="mt-2 font-display text-xl text-rose-50">
                  {entry.title}
                </h3>
                {entry.description && (
                  <p className="mt-2 text-sm italic text-rose-100/60">
                    {entry.description}
                  </p>
                )}
              </GlassCard>
            </button>
          </RevealOnScroll>
        ))}
      </section>

      {chapter.soundtrack.length > 0 && (
        <section className="mt-20">
          <RevealOnScroll>
            <h2 className="font-display text-2xl text-rose-50">Soundtrack</h2>
            <p className="mt-2 text-sm italic text-rose-100/50">
              Lagu-lagu yang menemani. (Tidak diputar otomatis.)
            </p>
          </RevealOnScroll>
          <div className="mt-6 space-y-2">
            {chapter.soundtrack.map((s) => (
              <RevealOnScroll key={s.id} delay={0.05}>
                <GlassCard className="flex items-center gap-4 p-4">
                  <span className="text-rose-200/60">♪</span>
                  <div className="flex-1">
                    <p className="text-sm text-rose-50">
                      {s.title}
                      {s.artist && (
                        <span className="text-rose-200/60"> — {s.artist}</span>
                      )}
                    </p>
                    {s.note && (
                      <p className="mt-0.5 text-xs italic text-rose-100/50">
                        {s.note}
                      </p>
                    )}
                  </div>
                </GlassCard>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}

      <GlassModal open={!!open} onClose={() => setOpen(null)} className="max-w-2xl">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs uppercase tracking-widest text-rose-200/70">
                {formatDateID(open.date)}
                {open.mood && ` · ${open.mood}`}
              </p>
              <h2 className="mt-2 font-display text-3xl text-rose-50">
                {open.title}
              </h2>
              <div className="mt-6 space-y-4 whitespace-pre-line font-serif text-lg leading-relaxed text-rose-100/80">
                {open.content}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassModal>
    </div>
  )
}