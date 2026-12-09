import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useChapter } from '@/hooks/useChapter'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import { formatDateID } from '@/lib/content'

export function HerChapterHomePage() {
  const { chapter } = useChapter()
  const navigate = useNavigate()

  if (!chapter) return null

  const featured = chapter.memories.filter((mem) => mem.is_featured).slice(0, 3)
  const recent = [...chapter.timeline]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <section className="text-center">
        {/* Sapaan menyambut */}
        <motion.p
          className="font-serif text-lg italic text-rose-200/70 sm:text-xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Selamat datang, {chapter.name}
        </motion.p>

        <motion.p
          className="mt-6 font-display text-xs tracking-[0.45em] text-rose-200/60"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {chapter.intro.tagline}
        </motion.p>

        <motion.h1
          className="mt-4 font-display text-5xl leading-[1.05] text-rose-50 sm:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {chapter.intro.title}
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-rose-100/60 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          {chapter.intro.intro}
        </motion.p>

        {/* Penutup sapaan — halus */}
        <motion.p
          className="mx-auto mt-8 max-w-md font-serif text-sm italic text-rose-200/45"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          — semua yang kutulis di sini, kusimpan untukmu.
        </motion.p>
      </section>

      {featured.length > 0 && (
        <section className="mt-24">
          <RevealOnScroll>
            <h2 className="font-display text-2xl text-rose-50 sm:text-3xl">
              Momen yang Tinggal
            </h2>
          </RevealOnScroll>
          <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((mem) => (
              <StaggerItem key={mem.id}>
                <GlassCard
                  variant="interactive"
                  className="h-full p-6"
                  onClick={() => navigate('/her-chapter/memories')}
                >
                  <div className="mb-4 aspect-video rounded-xl bg-gradient-to-br from-rose-400/25 via-pink-400/15 to-amber-200/20" />
                  <p className="text-xs uppercase tracking-widest text-rose-200/70">
                    {formatDateID(mem.date)}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-rose-50">
                    {mem.title}
                  </h3>
                  {mem.description && (
                    <p className="mt-2 line-clamp-2 text-sm text-rose-100/60">
                      {mem.description}
                    </p>
                  )}
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      )}

      {recent.length > 0 && (
        <section className="mt-24">
          <RevealOnScroll>
            <h2 className="font-display text-2xl text-rose-50 sm:text-3xl">
              Yang Baru-Baru Ini
            </h2>
          </RevealOnScroll>
          <div className="mt-8 space-y-3">
            {recent.map((ev, i) => (
              <RevealOnScroll key={ev.id} delay={i * 0.05}>
                <GlassCard className="flex items-center gap-4 p-5">
                  <div className="h-2 w-2 shrink-0 rounded-full bg-rose-300 shadow-[0_0_12px_rgba(244,114,182,0.6)]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-widest text-rose-200/70">
                      {formatDateID(ev.date)}
                    </p>
                    <p className="mt-1 truncate font-display text-lg text-rose-50">
                      {ev.title}
                    </p>
                  </div>
                </GlassCard>
              </RevealOnScroll>
            ))}
            <div className="pt-4 text-center">
              <GlassButton
                variant="ghost"
                onClick={() => navigate('/her-chapter/timeline')}
              >
                Lihat semua →
              </GlassButton>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}