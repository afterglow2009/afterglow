import { useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteDoc, doc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useAdminMemories } from '@/hooks/useContent'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'
import { formatDateID } from '@/lib/content'

export function AdminMemoriesPage() {
  const { data: memories, loading } = useAdminMemories()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Hapus kenangan "${title}"? Aksi ini tidak bisa dibatalkan.`)) return
    setDeletingId(id)
    try {
      await deleteDoc(doc(db, 'memories', id))
      window.location.reload() // Refresh sederhana setelah hapus
    } catch (err) {
      console.error(err)
      alert('Gagal menghapus.')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) return <div className="text-starlight">Memuat data...</div>

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-3xl text-starlight">Kelola Kenangan</h1>
        <Link to="/admin/memories/new">
          <GlassButton variant="primary">+ Tambah Kenangan</GlassButton>
        </Link>
      </div>

      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-starlight/80">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-starlight/50">
              <tr>
                <th className="px-6 py-4">Judul</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {memories.map((mem) => (
                <tr key={mem.id} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-4 font-medium text-starlight">{mem.title}</td>
                  <td className="px-6 py-4 capitalize">{mem.category.replace('_', ' ')}</td>
                  <td className="px-6 py-4">{formatDateID(mem.date)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs ${
                      mem.privacy_status === 'public' ? 'bg-emerald-400/10 text-emerald-400' :
                      mem.privacy_status === 'private' ? 'bg-amber-400/10 text-amber-400' :
                      'bg-starlight/10 text-starlight/60'
                    }`}>
                      {mem.privacy_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/admin/memories/${mem.id}`} className="text-soft-lavender hover:text-white transition-colors">Edit</Link>
                      <button
                        onClick={() => handleDelete(mem.id, mem.title)}
                        disabled={deletingId === mem.id}
                        className="text-rose-400 hover:text-rose-300 transition-colors disabled:opacity-50"
                      >
                        {deletingId === mem.id ? 'Hapus...' : 'Hapus'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {memories.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-starlight/40">
                    Belum ada data. Klik "+ Tambah Kenangan" untuk memulai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}