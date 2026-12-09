import { useChapter } from '@/hooks/useChapter'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { formatDateID } from '@/lib/content'

export function OurStoryPage() {
  const { chapter } = useChapter()
  if (!chapter) return null

  const sorted = [...chapter.storySections].sort((a, b) => a.order - b.order)

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader
        eyebrow={`Her Chapter · ${chapter.name}`}
        title="Cerita Kami"
        description={chapter.subtitle}
      />

      <div className="mt-16 space-y-12">
        {sorted.map((s, i) => (
          <RevealOnScroll key={s.id} delay={i * 0.05}>
            <div className="relative pl-10 sm:pl-16">
              <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-rose-200/30 bg-rose-950/40 backdrop-blur-md">
                <span className="font-display text-sm text-rose-200">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              {s.date && (
                <p className="text-xs uppercase tracking-[0.3em] text-rose-200/70">
                  {formatDateID(s.date)}
                </p>
              )}
              <h2 className="mt-2 font-display text-2xl leading-tight text-rose-50 sm:text-3xl">
                {s.heading}
              </h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-rose-100/70">
                {s.body}
              </p>
              {i < sorted.length - 1 && (
                <div
                  className="absolute bottom-0 left-4 top-12 w-px -translate-x-1/2 bg-gradient-to-b from-rose-300/40 via-rose-300/15 to-transparent"
                  aria-hidden
                />
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>

      <RevealOnScroll delay={0.2}>
        <GlassCard className="mt-16 p-8 text-center">
          <p className="font-serif text-xl italic text-rose-100/70">
            "Cerita ini belum selesai. Mungkin tidak akan pernah."
          </p>
        </GlassCard>
      </RevealOnScroll>
    </div>
  )
}