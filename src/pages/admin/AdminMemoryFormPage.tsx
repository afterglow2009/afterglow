import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db, auth } from '@/lib/firebase'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'
import type { Memory, ContentCategory } from '@/types/content'

const CATEGORIES: { value: ContentCategory; label: string }[] = [
  { value: 'childhood', label: 'Masa Kecil' },
  { value: 'family', label: 'Keluarga' },
  { value: 'friends', label: 'Teman' },
  { value: 'school', label: 'Sekolah' },
  { value: 'personal', label: 'Personal' },
  { value: 'travel', label: 'Perjalanan' },
  { value: 'achievements', label: 'Pencapaian' },
  { value: 'special_days', label: 'Hari Spesial' },
]

export function AdminMemoryFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEditing = !!id

  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    category: 'personal' as ContentCategory,
    privacy_status: 'draft' as Memory['privacy_status'],
    is_featured: false,
    tagsString: '',
  })

  useEffect(() => {
    if (!isEditing) return
    const fetchDoc = async () => {
      const ref = doc(db, 'memories', id)
      const snap = await getDoc(ref)
      if (snap.exists()) {
        const data = snap.data() as Memory
        setFormData({
          title: data.title || '',
          description: data.description || '',
          date: data.date || '',
          category: data.category || 'personal',
          privacy_status: data.privacy_status || 'draft',
          is_featured: data.is_featured || false,
          tagsString: data.tags ? data.tags.join(', ') : '',
        })
      }
      setLoading(false)
    }
    fetchDoc()
  }, [id, isEditing])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    const payload = {
      title: formData.title,
      description: formData.description,
      date: formData.date,
      category: formData.category,
      privacy_status: formData.privacy_status,
      is_featured: formData.is_featured,
      tags: formData.tagsString.split(',').map((t) => t.trim()).filter(Boolean),
      world_scope: 'my_life',
      updated_at: serverTimestamp(),
    }

    try {
      if (isEditing) {
        await updateDoc(doc(db, 'memories', id), payload)
      } else {
        const newRef = doc(db, 'memories', crypto.randomUUID())
        await setDoc(newRef, {
          ...payload,
          id: newRef.id,
          owner_id: auth.currentUser?.uid || 'owner-001',
          created_at: serverTimestamp(),
          sort_order: 0,
          media: [], // Placeholder, media upload di Blok 6
        })
      }
      navigate('/admin/memories')
    } catch (err) {
      console.error(err)
      alert('Gagal menyimpan data.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-starlight">Memuat data...</div>

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-center gap-4">
        <Link to="/admin/memories" className="text-starlight/60 hover:text-starlight">
          &larr; Kembali
        </Link>
        <h1 className="font-display text-3xl text-starlight">
          {isEditing ? 'Edit Kenangan' : 'Tambah Kenangan Baru'}
        </h1>
      </div>

      <GlassCard className="p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Judul</label>
              <input name="title" value={formData.title} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Tanggal</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Deskripsi / Cerita</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none resize-y" />
            <p className="mt-1 text-[10px] text-starlight/40">Mendukung format Markdown (nanti akan dirender sebagai teks kaya).</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Kategori</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-[#17112D] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none">
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Status Privasi</label>
              <select name="privacy_status" value={formData.privacy_status} onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-[#17112D] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none">
                <option value="draft">Draft (Hanya Admin)</option>
                <option value="private">Private (Hanya Admin)</option>
                <option value="unlisted">Unlisted (Via link)</option>
                <option value="public">Public (Tampil di Website)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">Tags (pisahkan dengan koma)</label>
            <input name="tagsString" value={formData.tagsString} onChange={handleChange} placeholder="hujan, payung, pertama" className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none" />
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} className="h-4 w-4 rounded border-white/20 bg-white/5 text-soft-lavender focus:ring-soft-lavender" />
            <span className="text-sm text-starlight/80">Tampilkan sebagai Featured di Beranda</span>
          </label>

          <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
            <GlassButton type="button" variant="ghost" onClick={() => navigate('/admin/memories')}>Batal</GlassButton>
            <GlassButton type="submit" variant="primary" disabled={saving}>{saving ? 'Menyimpan...' : 'Simpan Kenangan'}</GlassButton>
          </div>
        </form>
      </GlassCard>
    </div>
  )
}