import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useMemories } from '@/hooks/useContent'
import { yearsOf, formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassModal } from '@/components/ui/GlassModal'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'
import type { Memory } from '@/types/content'

const CATEGORIES = [
  { value: 'all', label: 'Semua' },
  { value: 'childhood', label: 'Masa Kecil' },
  { value: 'family', label: 'Keluarga' },
  { value: 'friends', label: 'Teman' },
  { value: 'travel', label: 'Perjalanan' },
  { value: 'personal', label: 'Personal' },
  { value: 'achievements', label: 'Pencapaian' },
]

export function MemoriesPage() {
  const { data: memories, loading } = useMemories()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [year, setYear] = useState('all')
  const [openMemory, setOpenMemory] = useState<Memory | null>(null)

  const years = useMemo(() => yearsOf(memories), [memories])

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center text-starlight">Memuat kenangan...</div>

  const filtered = memories.filter((mem) => {
    if (cat !== 'all' && mem.category !== cat) return false
    if (year !== 'all' && !mem.date.startsWith(year)) return false
    if (query) {
      const q = query.toLowerCase()
      const hay = `${mem.title} ${mem.description ?? ''} ${mem.tags.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader eyebrow="My Life · Memories" title="Kenangan" description="Fragmen yang disimpan — bukan karena penting, tapi karena berarti." />
      
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_auto_auto] gap-4 items-end">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kenangan..." className="w-full rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm text-starlight placeholder:text-starlight/40 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-soft-lavender/40" />
        <FilterChips label="Kategori" value={cat} onChange={setCat} options={CATEGORIES} />
        <FilterChips label="Tahun" value={year} onChange={setYear} options={[{ value: 'all', label: 'Semua' }, ...years.map((y) => ({ value: y, label: y }))]} />
      </div>

      <div className="mt-10">
        {filtered.length === 0 ? (
          <EmptyState title="Tidak ada kenangan yang cocok." message="Coba kata kunci lain, atau bersihkan filter." />
        ) : (
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((mem) => (
              <StaggerItem key={mem.id}>
                <motion.button onClick={() => setOpenMemory(mem)} className="w-full text-left" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <GlassCard variant="interactive" className="p-5 h-full">
                    {mem.media[0] ? <MediaThumb category={mem.category} aspect="landscape" isVideo={mem.media[0].mime_type.startsWith('video/')} /> : <MediaThumb category={mem.category} aspect="landscape" />}
                    <p className="mt-4 text-xs uppercase tracking-widest text-soft-lavender/70">{mem.category} · {formatDateID(mem.date)}</p>
                    <h3 className="mt-2 font-display text-xl text-starlight leading-snug">{mem.title}</h3>
                    {mem.description && <p className="mt-2 text-sm text-starlight/60 line-clamp-3">{mem.description}</p>}
                  </GlassCard>
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>

      <GlassModal open={!!openMemory} onClose={() => setOpenMemory(null)} title={openMemory?.title}>
        {openMemory && (
          <div className="space-y-4">
            <MediaThumb category={openMemory.category} aspect="landscape" />
            <div className="text-xs uppercase tracking-widest text-soft-lavender/70">{openMemory.category} · {formatDateID(openMemory.date)}{openMemory.place && ` · ${openMemory.place}`}</div>
            {openMemory.description && <p className="text-starlight/70 leading-relaxed whitespace-pre-line">{openMemory.description}</p>}
            {openMemory.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {openMemory.tags.map((t) => <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-starlight/60">#{t}</span>)}
              </div>
            )}
          </div>
        )}
      </GlassModal>
    </div>
  )
}