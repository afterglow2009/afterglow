import { useMemo, useState } from 'react'
import { useGallery } from '@/hooks/useContent'
import { yearsOf } from '@/lib/content'
import { PageHeader } from '@/components/ui/PageHeader'
import { FilterChips } from '@/components/ui/FilterChips'
import { EmptyState } from '@/components/ui/EmptyState'
import { MediaThumb } from '@/components/ui/MediaThumb'
import { Lightbox } from '@/components/gallery/Lightbox'
import type { GalleryItem } from '@/types/content'

function Card({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mb-4 block w-full break-inside-avoid text-left transition-transform duration-300 hover:-translate-y-1">
      <MediaThumb category={item.category} aspect={item.aspect} className="shadow-glass" />
      <div className="mt-2 px-1">
        <p className="text-sm text-starlight/80">{item.title}</p>
        <p className="text-xs text-starlight/40">{item.date.slice(0, 4)}</p>
      </div>
    </button>
  )
}

export function GalleryPage() {
  const { data: gallery, loading } = useGallery()
  const [year, setYear] = useState('all')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const years = useMemo(() => yearsOf(gallery), [gallery])

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center text-starlight">Memuat galeri...</div>

  const visible = gallery.filter((g) => year === 'all' || g.date.startsWith(year))
  const openLightbox = (id: string) => {
    const idx = gallery.findIndex((g) => g.id === id)
    if (idx !== -1) setLightboxIdx(idx)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader eyebrow="My Life · Gallery" title="Galeri" description="Sebagian kenangan lebih baik diceritakan lewat gambar." />
      <div className="mt-10">
        <FilterChips label="Tahun" value={year} onChange={setYear} options={[{ value: 'all', label: 'Semua' }, ...years.map((y) => ({ value: y, label: y }))]} />
      </div>

      <div className="mt-10">
        {visible.length === 0 ? (
          <EmptyState title="Belum ada foto di tahun ini." message="Coba pilih tahun lain." />
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {visible.map((item) => <Card key={item.id} item={item} onClick={() => openLightbox(item.id)} />)}
          </div>
        )}
      </div>

      {lightboxIdx !== null && <Lightbox items={gallery} initialIndex={lightboxIdx} onClose={() => setLightboxIdx(null)} />}
    </div>
  )
}