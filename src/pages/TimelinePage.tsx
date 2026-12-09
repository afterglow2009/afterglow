import { useMemo, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useTimeline } from '@/hooks/useContent'
import { yearsOf, formatDateID } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

export function TimelinePage() {
  const { data: timeline, loading } = useTimeline()
  const [yearFilter, setYearFilter] = useState('all')
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 70%', 'end end'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  const events = useMemo(() => {
    return [...timeline].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [timeline])

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center text-starlight">Memuat timeline...</div>

  const years = yearsOf(events)
  const visible = events.filter((e) => yearFilter === 'all' || e.date.startsWith(yearFilter))

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader eyebrow="My Life · Timeline" title="Perjalanan Hidup" description="Garis waktu yang tumbuh seiring kamu menggulir." />
      <div className="mt-10">
        <FilterChips label="Tahun" value={yearFilter} onChange={setYearFilter} options={[{ value: 'all', label: 'Semua' }, ...years.map((y) => ({ value: y, label: y }))]} />
      </div>

      {visible.length === 0 ? (
        <div className="mt-12"><EmptyState title="Belum ada peristiwa di tahun ini." message="Coba pilih tahun lain." /></div>
      ) : (
        <div ref={containerRef} className="relative mt-12 pb-8">
          <motion.div aria-hidden style={{ scaleY }} className={cn('absolute top-0 bottom-0 w-px origin-top z-0', 'left-4 lg:left-1/2 lg:-translate-x-1/2', 'bg-gradient-to-b from-soft-lavender/60 via-nebula-purple/50 to-galaxy-blue/40')} />
          <div className="space-y-12">
            {visible.map((event, i) => (
              <motion.div key={event.id} className="relative z-[1]" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                <div className={cn('absolute top-4 h-3 w-3 rounded-full bg-soft-lavender -translate-x-1/2 ring-4 ring-deep-space shadow-glow z-[2]', 'left-4 lg:left-1/2')} />
                <div className={cn('pl-12 lg:pl-0 lg:w-1/2', i % 2 === 0 ? 'lg:pr-12' : 'lg:ml-auto lg:pl-12')}>
                  <GlassCard className="p-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-soft-lavender/70">{formatDateID(event.date)}{event.location && ` · ${event.location}`}</p>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl text-starlight">{event.title}</h3>
                    {event.description && <p className="mt-2 text-sm text-starlight/60 leading-relaxed">{event.description}</p>}
                  </GlassCard>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}