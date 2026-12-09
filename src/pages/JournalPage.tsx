import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useJournals } from '@/hooks/useContent'
import { yearsOf, formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassModal } from '@/components/ui/GlassModal'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import type { JournalEntry } from '@/types/content'

export function JournalPage() {
  const { data: journal, loading } = useJournals()
  const [year, setYear] = useState('all')
  const [open, setOpen] = useState<JournalEntry | null>(null)

  const years = useMemo(() => yearsOf(journal), [journal])

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center text-starlight">Memuat jurnal...</div>

  const all = [...journal].sort((a, b) => (a.date < b.date ? 1 : -1))
  const visible = all.filter((j) => year === 'all' || j.date.startsWith(year))

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader eyebrow="My Life · Journal" title="Jurnal" description="Catatan-catatan kecil. Kadang panjang, kadang hanya satu kalimat." />
      <div className="mt-10">
        <FilterChips label="Tahun" value={year} onChange={setYear} options={[{ value: 'all', label: 'Semua' }, ...years.map((y) => ({ value: y, label: y }))]} />
      </div>

      <div className="mt-10 space-y-4">
        {visible.length === 0 ? (
          <EmptyState title="Belum ada catatan." message="Coba tahun lain." />
        ) : (
          visible.map((entry) => (
            <motion.button key={entry.id} onClick={() => setOpen(entry)} className="block w-full text-left" whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <GlassCard variant="interactive" className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-soft-lavender/70">{formatDateID(entry.date)}{entry.mood && ` · ${entry.mood}`}</p>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl text-starlight">{entry.title}</h3>
                    {entry.description && <p className="mt-2 text-sm text-starlight/60">{entry.description}</p>}
                  </div>
                  <span className="text-2xl text-soft-lavender/40">→</span>
                </div>
              </GlassCard>
            </motion.button>
          ))
        )}
      </div>

      <GlassModal open={!!open} onClose={() => setOpen(null)} className="max-w-2xl">
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, rotateX: -12, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 1200, transformOrigin: 'top center' }}>
              <p className="text-xs uppercase tracking-widest text-soft-lavender/70">{formatDateID(open.date)}{open.mood && ` · ${open.mood}`}</p>
              <h2 className="mt-2 font-display text-3xl text-starlight">{open.title}</h2>
              <div className="mt-6 font-serif text-lg text-starlight/80 leading-relaxed space-y-4 whitespace-pre-line">{open.content}</div>
              {open.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {open.tags.map((t) => <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-starlight/60">#{t}</span>)}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </GlassModal>
    </div>
  )
}