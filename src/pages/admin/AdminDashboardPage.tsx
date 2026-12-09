import { useState } from 'react'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'
import { seedMyLifeData } from '@/lib/seed'

export function AdminDashboardPage() {
  const [seeding, setSeeding] = useState(false)
  const [seeded, setSeeded] = useState(false)

  const handleSeed = async () => {
    setSeeding(true)
    try {
      await seedMyLifeData()
      setSeeded(true)
    } catch (err) {
      console.error(err)
      alert('Gagal memindahkan data. Cek console untuk detail.')
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-starlight mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6">
          <p className="text-sm text-starlight/50">Total Memories</p>
          <p className="mt-2 font-display text-4xl text-soft-lavender">
            {seeded ? 6 : '—'}
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="text-sm text-starlight/50">Total Journal</p>
          <p className="mt-2 font-display text-4xl text-soft-lavender">
            {seeded ? 5 : '—'}
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <p className="text-sm text-starlight/50">Total Her Chapter</p>
          <p className="mt-2 font-display text-4xl text-rose-300">3</p>
        </GlassCard>
      </div>

      <div className="mt-8">
        <GlassCard className="p-6 border-l-4 border-l-soft-lavender">
          <h3 className="text-lg font-medium text-starlight">Migrasi Data (My Life)</h3>
          <p className="mt-2 text-sm text-starlight/60">
            Klik tombol di bawah untuk memindahkan data contoh (dummy) ke database Firestore. 
            Data ini akan langsung muncul di halaman publik.
          </p>
          <div className="mt-4">
            <GlassButton
              variant="primary"
              onClick={handleSeed}
              disabled={seeding || seeded}
            >
              {seeding
                ? 'Memindahkan...'
                : seeded
                  ? 'Berhasil Dipindahkan!'
                  : 'Pindahkan Data Dummy'}
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}