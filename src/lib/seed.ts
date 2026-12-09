import { doc, writeBatch } from 'firebase/firestore'
import { db } from './firebase'
import { memories, timeline, journal, gallery, biography } from '@/data/dummy'

// Fungsi untuk membuang properti yang bernilai 'undefined' secara rekursif
function cleanData<T>(data: T): T {
  return JSON.parse(JSON.stringify(data))
}

export async function seedMyLifeData(): Promise<void> {
  const batch = writeBatch(db)

  memories.forEach((m) => {
    const ref = doc(db, 'memories', m.id)
    batch.set(ref, cleanData(m))
  })

  timeline.forEach((t) => {
    const ref = doc(db, 'timeline', t.id)
    batch.set(ref, cleanData(t))
  })

  journal.forEach((j) => {
    const ref = doc(db, 'journals', j.id)
    batch.set(ref, cleanData(j))
  })

  gallery.forEach((g) => {
    const ref = doc(db, 'gallery', g.id)
    batch.set(ref, cleanData(g))
  })

  // Biografi disimpan sebagai satu dokumen di koleksi 'settings'
  batch.set(doc(db, 'settings', 'biography'), cleanData(biography))

  await batch.commit()
}