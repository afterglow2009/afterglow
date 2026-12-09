import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import { LockIcon } from '@/components/her-chapter/HerChapterLockModal'
import { formatDateID } from '@/lib/content'
import {
  useMemories,
  useTimeline,
  useGallery,
  useJournals,
  useBiography,
} from '@/hooks/useContent'

function SectionHeader({ eyebrow, title, to, linkLabel = 'Selengkapnya →' }: { eyebrow: string; title: string; to: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-soft-lavender/70">{eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl text-starlight sm:text-3xl">{title}</h2>
      </div>
      <Link to={to} className="whitespace-nowrap text-sm text-soft-lavender/70 transition-colors hover:text-starlight">
        {linkLabel}
      </Link>
    </div>
  )
}

export function HomePage() {
  const navigate = useNavigate()
  const { data: memories } = useMemories()
  const { data: timeline } = useTimeline()
  const { data: gallery } = useGallery()
  const { data: journal } = useJournals()
  const { data: biography } = useBiography()

  const featuredMemories = memories.filter((m) => m.is_featured).slice(0, 3)
  const recentTimeline = [...timeline].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3)
  const galleryPreview = gallery.slice(0, 4)
  const journalPreview = [...journal].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 2)
  const bioFirstSection = biography ? [...biography.sections].sort((a, b) => a.order - b.order)[0] : null

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* HERO */}
      <section className="text-center">
        <motion.p className="font-display text-sm tracking-[0.4em] text-soft-lavender/80" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          A LIVING DIGITAL ARCHIVE
        </motion.p>
        <motion.h1 className="mt-6 font-display text-4xl leading-tight text-starlight sm:text-6xl lg:text-7xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          Every memory<br />
          <span className="bg-gradient-to-r from-soft-lavender via-starlight to-nebula-purple bg-clip-text text-transparent">
            deserves a place.
          </span>
        </motion.h1>
        <motion.p className="mx-auto mt-6 max-w-2xl text-base text-starlight/60 sm:text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          Welcome to AFTERGLOW — a personal journey through time, people, and quiet moments that shape a life. Wander through the memories. Take your time.
        </motion.p>
        <motion.div className="mt-10 flex items-center justify-center" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
          <GlassButton variant="primary" size="lg" onClick={() => navigate('/timeline')}>
            Explore the Timeline
          </GlassButton>
        </motion.div>
      </section>

      <RevealOnScroll>
        <div className="mx-auto mt-24 max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-soft-lavender/60">THE IDEA</p>
          <p className="mt-6 font-serif text-xl italic leading-relaxed text-starlight/70 sm:text-2xl">
            Bukan portofolio. Bukan media sosial.<br />
            Sebuah tempat untuk menyimpan hal-hal yang tidak ingin hilang — perlahan, personal, dan cukup untuk diri sendiri.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-28 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
        {/* 01 Biography */}
        <section>
          <RevealOnScroll>
            <SectionHeader eyebrow="01 · About" title="Tentang Aku" to="/biography" linkLabel="Baca lengkap →" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.05}>
            <Link to="/biography" className="block">
              <GlassCard variant="interactive" className="h-full p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="shrink-0">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-nebula-purple/60 via-soft-lavender/40 to-galaxy-blue/40 shadow-glow">
                      <span className="font-display text-2xl text-starlight">A</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-lg leading-snug text-starlight sm:text-xl">
                      {biography?.intro || 'Memuat biografi...'}
                    </p>
                    {bioFirstSection && (
                      <>
                        <h3 className="mt-5 text-[10px] uppercase tracking-[0.3em] text-soft-lavender/60">{bioFirstSection.heading}</h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-starlight/60">{bioFirstSection.body}</p>
                      </>
                    )}
                  </div>
                </div>
              </GlassCard>
            </Link>
          </RevealOnScroll>
        </section>

        {/* 02 Timeline */}
        <section>
          <RevealOnScroll>
            <SectionHeader eyebrow="02 · Timeline" title="Perjalanan" to="/timeline" linkLabel="Lihat semua →" />
          </RevealOnScroll>
          <StaggerGroup className="space-y-3">
            {recentTimeline.map((ev) => (
              <StaggerItem key={ev.id}>
                <Link to="/timeline" className="block">
                  <GlassCard variant="interactive" className="flex items-center gap-4 p-4 sm:p-5">
                    <div className="h-2 w-2 shrink-0 rounded-full bg-soft-lavender shadow-glow" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-soft-lavender/70">{formatDateID(ev.date)}{ev.location && ` · ${ev.location}`}</p>
                      <p className="mt-1 truncate font-display text-base text-starlight sm:text-lg">{ev.title}</p>
                    </div>
                  </GlassCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>

      {/* 03 Memories */}
      <section className="mt-28">
        <RevealOnScroll>
          <SectionHeader eyebrow="03 · Memories" title="Kenangan" to="/memories" linkLabel="Jelajahi →" />
        </RevealOnScroll>
        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredMemories.map((mem) => (
            <StaggerItem key={mem.id}>
              <Link to="/memories" className="block h-full">
                <GlassCard variant="interactive" className="h-full p-5">
                  <MediaThumb category={mem.category} aspect="landscape" />
                  <p className="mt-4 text-xs uppercase tracking-widest text-soft-lavender/70">{formatDateID(mem.date)}</p>
                  <h3 className="mt-2 font-display text-xl text-starlight">{mem.title}</h3>
                  {mem.description && <p className="mt-2 line-clamp-2 text-sm text-starlight/60">{mem.description}</p>}
                </GlassCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <div className="mt-28 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
        {/* 04 Gallery */}
        <section>
          <RevealOnScroll>
            <SectionHeader eyebrow="04 · Gallery" title="Galeri" to="/gallery" linkLabel="Buka galeri →" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.05}>
            <div className="grid grid-cols-2 gap-3">
              {galleryPreview.map((g) => (
                <Link key={g.id} to="/gallery" className="group block">
                  <div className="overflow-hidden rounded-xl">
                    <MediaThumb category={g.category} aspect="square" className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </section>

        {/* 05 Journal */}
        <section>
          <RevealOnScroll>
            <SectionHeader eyebrow="05 · Journal" title="Jurnal" to="/journal" linkLabel="Baca jurnal →" />
          </RevealOnScroll>
          <div className="space-y-4">
            {journalPreview.map((j, i) => (
              <RevealOnScroll key={j.id} delay={i * 0.05}>
                <Link to="/journal" className="block">
                  <GlassCard variant="interactive" className="p-5 sm:p-6">
                    <p className="text-xs uppercase tracking-widest text-soft-lavender/70">{formatDateID(j.date)}{j.mood && ` · ${j.mood}`}</p>
                    <h3 className="mt-2 font-display text-lg text-starlight sm:text-xl">{j.title}</h3>
                    {j.description && <p className="mt-2 line-clamp-2 text-sm text-starlight/60">{j.description}</p>}
                  </GlassCard>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      </div>

      {/* 06 Her Chapter */}
      <section className="mt-28">
        <RevealOnScroll>
          <Link to="/her-chapter" className="block">
            <GlassCard variant="interactive" className="relative overflow-hidden border-rose-200/15 p-10 text-center sm:p-14">
              <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 20%, rgba(244,114,182,0.15) 0%, transparent 60%)' }} />
              <div className="relative">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-rose-200/30 bg-rose-200/5 text-rose-200 shadow-[0_0_24px_rgba(244,114,182,0.25)]">
                  <LockIcon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-xs uppercase tracking-[0.4em] text-rose-200/70">06 · Terkunci</p>
                <h2 className="mt-3 font-display text-3xl text-rose-50 sm:text-4xl">Her Chapter</h2>
                <p className="mx-auto mt-4 max-w-lg text-rose-100/60">Setiap musim punya kuncinya sendiri. Beberapa bab yang tidak ditulis untuk semua orang.</p>
                <p className="mt-6 text-sm text-rose-200/70 underline underline-offset-4">Masuk dengan PIN →</p>
              </div>
            </GlassCard>
          </Link>
        </RevealOnScroll>
      </section>
    </div>
  )
}