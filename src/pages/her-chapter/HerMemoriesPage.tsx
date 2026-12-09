import { useState } from 'react'
import { motion } from 'framer-motion'
import { useChapter } from '@/hooks/useChapter'
import { formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassModal } from '@/components/ui/GlassModal'
import { EmptyState } from '@/components/ui/EmptyState'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import type { Memory } from '@/types/content'

export function HerMemoriesPage() {
  const { chapter } = useChapter()
  const [query, setQuery] = useState('')
  const [openMemory, setOpenMemory] = useState<Memory | null>(null)

  if (!chapter) return null

  const filtered = chapter.memories.filter((mem) => {
    if (!query) return true
    const q = query.toLowerCase()
    const hay = `${mem.title} ${mem.description ?? ''} ${mem.tags.join(' ')}`.toLowerCase()
    return hay.includes(q)
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader
        eyebrow={`Her Chapter · ${chapter.name}`}
        title="Kenangan Kami"
        description="Hal-hal kecil yang tidak ingin kulupakan."
      />

      <div className="mt-10">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kenangan..."
          className="w-full max-w-md rounded-full border border-rose-200/15 bg-rose-950/20 px-5 py-3 text-sm text-rose-50 placeholder:text-rose-200/40 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-rose-300/40"
        />
      </div>

      <div className="mt-10">
        {filtered.length === 0 ? (
          <EmptyState
            title="Tidak ada kenangan."
            message="Coba kata kunci lain."
          />
        ) : (
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((mem) => (
              <StaggerItem key={mem.id}>
                <motion.button
                  onClick={() => setOpenMemory(mem)}
                  className="w-full text-left"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <GlassCard variant="interactive" className="h-full p-5">
                    <MediaThumb category={mem.category} aspect="landscape" />
                    <p className="mt-4 text-xs uppercase tracking-widest text-rose-200/70">
                      {formatDateID(mem.date)}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug text-rose-50">
                      {mem.title}
                    </h3>
                    {mem.description && (
                      <p className="mt-2 line-clamp-3 text-sm text-rose-100/60">
                        {mem.description}
                      </p>
                    )}
                  </GlassCard>
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>

      <GlassModal
        open={!!openMemory}
        onClose={() => setOpenMemory(null)}
        title={openMemory?.title}
      >
        {openMemory && (
          <div className="space-y-4">
            <MediaThumb category={openMemory.category} aspect="landscape" />
            <div className="text-xs uppercase tracking-widest text-rose-200/70">
              {formatDateID(openMemory.date)}
              {openMemory.place && ` · ${openMemory.place}`}
            </div>
            {openMemory.description && (
              <p className="whitespace-pre-line leading-relaxed text-rose-100/70">
                {openMemory.description}
              </p>
            )}
          </div>
        )}
      </GlassModal>
    </div>
  )
}