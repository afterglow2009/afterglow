import { useEffect, useState } from 'react'
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type {
  Memory,
  TimelineEvent,
  JournalEntry,
  GalleryItem,
  Biography,
} from '@/types/content'

// Helper untuk menangani fetching
function useFirestoreFetch<T>(
  fetchFn: () => Promise<T>,
  initialValue: T
) {
  const [data, setData] = useState<T>(initialValue)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFn()
      .then((res) => setData(res))
      .catch((err) => console.error('Fetch error:', err))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { data, loading }
}

// 1. Memories
export function useMemories() {
  return useFirestoreFetch<Memory[]>(async () => {
    const q = query(collection(db, 'memories'), where('privacy_status', '==', 'public'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as Memory)
  }, [])
}

// 2. Timeline
export function useTimeline() {
  return useFirestoreFetch<TimelineEvent[]>(async () => {
    const q = query(collection(db, 'timeline'), where('privacy_status', '==', 'public'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as TimelineEvent)
  }, [])
}

// 3. Journals
export function useJournals() {
  return useFirestoreFetch<JournalEntry[]>(async () => {
    const q = query(collection(db, 'journals'), where('privacy_status', '==', 'public'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as JournalEntry)
  }, [])
}

// 4. Gallery
export function useGallery() {
  return useFirestoreFetch<GalleryItem[]>(async () => {
    const q = query(collection(db, 'gallery'), where('privacy_status', '==', 'public'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => d.data() as GalleryItem)
  }, [])
}

// 5. Biography
export function useBiography() {
  return useFirestoreFetch<Biography | null>(async () => {
    const ref = doc(db, 'settings', 'biography')
    const snap = await getDoc(ref)
    if (snap.exists()) {
      return snap.data() as Biography
    }
    return null
  }, null)
}

// 6. Admin: Ambil SEMUA memories (tanpa filter privacy)
export function useAdminMemories() {
  const [data, setData] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, 'memories'))
    getDocs(q).then((snap) => {
      setData(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Memory))
      setLoading(false)
    })
  }, [])

  return { data, loading }
}