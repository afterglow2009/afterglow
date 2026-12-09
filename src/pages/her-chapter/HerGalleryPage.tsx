import { useMemo, useState } from 'react'
import { useChapter } from '@/hooks/useChapter'
import { yearsOf } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { Lightbox } from '@/components/gallery/Lightbox'
import type { GalleryItem } from '@/types/content'

function Card({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-4 block w-full break-inside-avoid text-left transition-transform duration-300 hover:-translate-y-1"
    >
      <MediaThumb
        category={item.category}
        aspect={item.aspect}
        className="shadow-glass"
      />
      <div className="mt-2 px-1">
        <p className="text-sm text-rose-50/80">{item.title}</p>
        <p className="text-xs text-rose-200/40">{item.date.slice(0, 4)}</p>
      </div>
    </button>
  )
}

export function HerGalleryPage() {
  const { chapter } = useChapter()
  const [year, setYear] = useState('all')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const all = useMemo(() => chapter?.gallery ?? [], [chapter])
  const years = useMemo(() => yearsOf(all), [all])

  if (!chapter) return null

  const visible = all.filter((g) => year === 'all' || g.date.startsWith(year))

  const openLightbox = (id: string) => {
    const idx = all.findIndex((g) => g.id === id)
    if (idx !== -1) setLightboxIdx(idx)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader
        eyebrow={`Her Chapter · ${chapter.name}`}
        title="Galeri Kami"
        description="Yang tersimpan dalam gambar."
      />

      <div className="mt-10">
        <FilterChips
          label="Tahun"
          value={year}
          onChange={setYear}
          options={[
            { value: 'all', label: 'Semua' },
            ...years.map((y) => ({ value: y, label: y })),
          ]}
        />
      </div>

      <div className="mt-10">
        {visible.length === 0 ? (
          <EmptyState title="Belum ada foto." message="Coba tahun lain." />
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
            {visible.map((item) => (
              <Card
                key={item.id}
                item={item}
                onClick={() => openLightbox(item.id)}
              />
            ))}
          </div>
        )}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          items={all}
          initialIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  )
}