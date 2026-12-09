import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { GlassButton } from '@/components/ui/GlassButton'
import { HerChapterLockModal, LockIcon } from './HerChapterLockModal'
import {
  getActiveChapterSlug,
  getChapterSession,
  saveChapterSession,
} from '@/lib/herChapterLock'
import { getChapterBySlug } from '@/data/herChapter'

interface UnlockPayload {
  slug: string
  name: string
  sessionToken: string
}

export function HerChapterGate() {
  const navigate = useNavigate()
  const [modalOpen, setModalOpen] = useState(false)
  const [tick, setTick] = useState(0)

  const slug = getActiveChapterSlug()
  const chapter = getChapterBySlug(slug ?? undefined)
  const unlocked = !!getChapterSession()

  useEffect(() => {
    if (!unlocked) setModalOpen(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleUnlock = (payload: UnlockPayload) => {
    saveChapterSession(payload.slug, payload.sessionToken)
    setModalOpen(false)
    setTick((t) => t + 1)
    void tick
  }

  if (chapter && unlocked) return <Outlet />

  return (
    <>
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-rose-200/30 bg-rose-200/5 text-rose-200 shadow-[0_0_28px_rgba(244,114,182,0.3)]">
            <LockIcon className="h-7 w-7" />
          </div>
          <p className="font-display text-xs tracking-[0.45em] text-rose-200/70">
            SELAMAT DATANG
          </p>
          <h1 className="mt-3 font-display text-4xl text-rose-50">Her Chapter</h1>
          <p className="mt-6 text-sm leading-relaxed text-rose-100/60">
            Ada cerita yang disimpan untuk orang-orang tertentu.
            <br />
            Kalau kamu di sini, mungkin kamu salah satunya.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <GlassButton variant="primary" onClick={() => setModalOpen(true)}>
              Masuk
            </GlassButton>
            <GlassButton variant="ghost" onClick={() => navigate('/')}>
              Kembali ke My Life
            </GlassButton>
          </div>
        </div>
      </div>
      <HerChapterLockModal
        open={modalOpen}
        onClose={() => navigate('/')}
        onUnlock={handleUnlock}
      />
    </>
  )
}