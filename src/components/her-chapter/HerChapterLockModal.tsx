import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import { PinInput, type PinInputHandle } from './PinInput'
import { cn } from '@/lib/utils'
import { unlockHerChapter, ApiError } from '@/lib/api'

interface UnlockPayload {
  slug: string
  name: string
  sessionToken: string
}

interface Props {
  open: boolean
  onClose: () => void
  onUnlock: (payload: UnlockPayload) => void
}

const KEYPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back']

export function HerChapterLockModal({ open, onClose, onUnlock }: Props) {
  const pinRef = useRef<PinInputHandle>(null)
  const constraintsRef = useRef<HTMLDivElement>(null)
  const dragControls = useDragControls()
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const title = 'Her Chapter'

  useEffect(() => {
    if (!open) {
      setError('')
      setSuccess(false)
      setLoading(false)
      pinRef.current?.reset()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const handleComplete = async (pin: string) => {
    if (success || loading) return
    setLoading(true)
    try {
      const result = await unlockHerChapter(pin)
      pinRef.current?.success()
      setError('')
      setSuccess(true)
      window.setTimeout(() => {
        onUnlock({
          slug: result.slug,
          name: result.name,
          sessionToken: result.sessionToken,
        })
      }, 1000)
    } catch (err) {
      pinRef.current?.shake()
      if (err instanceof ApiError) {
        setError(
          err.status === 429
            ? err.message
            : err.status === 0
              ? 'Koneksi gagal. Coba lagi.'
              : 'PIN salah. Coba lagi.',
        )
      } else {
        setError('Terjadi kesalahan.')
      }
      window.setTimeout(() => pinRef.current?.reset(), 700)
    } finally {
      setLoading(false)
    }
  }

  const handleKeypad = (key: string) => {
    if (!pinRef.current || success || loading) return
    if (error) setError('')
    if (key === 'back') pinRef.current.deleteLast()
    else pinRef.current.pushDigit(key)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <div
            ref={constraintsRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center p-6"
          >
            <motion.div
              drag
              dragControls={dragControls}
              dragListener={false}
              dragMomentum={false}
              dragElastic={0.05}
              dragConstraints={constraintsRef}
              className="pointer-events-auto relative"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={
                success
                  ? {
                      opacity: 0,
                      scale: 0.95,
                      transition: {
                        duration: 0.45,
                        delay: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 24,
                mass: 0.85,
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="her-lock-title"
            >
              <div
                className="w-[20rem] overflow-hidden rounded-2xl border border-white/15 sm:w-[21rem]"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(30,20,35,0.82) 0%, rgba(15,10,20,0.92) 100%)',
                  backdropFilter: 'blur(24px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(24px) saturate(160%)',
                  boxShadow: success
                    ? '0 24px 60px -18px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 50px -15px rgba(110,231,183,0.5), 0 0 90px -30px rgba(110,231,183,0.35)'
                    : '0 24px 60px -18px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 50px -15px rgba(244,114,182,0.5), 0 0 90px -30px rgba(244,114,182,0.35)',
                }}
              >
                <div
                  onPointerDown={(e) => dragControls.start(e)}
                  className="flex h-9 cursor-grab touch-none select-none items-center gap-2 border-b border-white/10 px-3 active:cursor-grabbing"
                >
                  <div className="flex items-center gap-1" aria-hidden>
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-all hover:brightness-125"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 30%, #ff8a80, #ff5f57)',
                        boxShadow: '0 0 6px rgba(255,95,87,0.4)',
                      }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-all hover:brightness-125"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 30%, #ffd76a, #febc2e)',
                        boxShadow: '0 0 6px rgba(254,188,46,0.4)',
                      }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-all hover:brightness-125"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 30%, #4de07a, #28c840)',
                        boxShadow: '0 0 6px rgba(40,200,64,0.4)',
                      }}
                    />
                  </div>

                  <p
                    id="her-lock-title"
                    className="flex-1 text-center text-[10px] tracking-[0.2em] text-rose-100/60"
                  >
                    {success ? 'TERBUKA' : title.toUpperCase()}
                  </p>

                  <div className="w-[36px]" aria-hidden />
                </div>

                <div className="px-5 py-4">
                  <div className="mb-4 flex flex-col items-center text-center">
                    <motion.div
                      className={cn(
                        'mb-2.5 flex h-12 w-12 items-center justify-center rounded-full border',
                        success
                          ? 'border-emerald-300/60 bg-emerald-400/10 text-emerald-200'
                          : 'border-rose-300/40 bg-rose-400/10 text-rose-200',
                      )}
                      style={{
                        boxShadow: success
                          ? '0 0 24px rgba(110,231,183,0.55), inset 0 0 16px rgba(110,231,183,0.2)'
                          : '0 0 24px rgba(244,114,182,0.55), inset 0 0 16px rgba(244,114,182,0.2)',
                      }}
                      animate={
                        success
                          ? { rotate: [0, -18, 12, -6, 0], scale: [1, 1.2, 1] }
                          : { rotate: 0, scale: 1 }
                      }
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {success ? (
                          <motion.span
                            key="open"
                            initial={{ opacity: 0, rotate: -120, scale: 0.4 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              type: 'spring',
                              stiffness: 450,
                              damping: 18,
                            }}
                          >
                            <UnlockIcon className="h-5 w-5" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="lock"
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, rotate: 120, scale: 0.4 }}
                            transition={{
                              type: 'spring',
                              stiffness: 450,
                              damping: 18,
                            }}
                          >
                            <LockIcon className="h-5 w-5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    <p className="text-xs text-rose-100/50">
                      {success ? (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35 }}
                          className="block"
                        >
                          Selamat datang. Sudah kutunggu.
                        </motion.span>
                      ) : loading ? (
                        'Memeriksa PIN...'
                      ) : (
                        'Hai. Senang kamu datang.'
                      )}
                    </p>
                  </div>

                  <PinInput
                    ref={pinRef}
                    onComplete={handleComplete}
                    disabled={success || loading}
                  />

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {KEYPAD.map((k, i) => {
                      if (k === '')
                        return <div key={`spacer-${i}`} aria-hidden />
                      const isBack = k === 'back'
                      return (
                        <motion.button
                          key={k}
                          type="button"
                          onClick={() => handleKeypad(k)}
                          disabled={success || loading}
                          aria-label={isBack ? 'Hapus digit' : `Angka ${k}`}
                          whileHover={{
                            scale: success || loading ? 1 : 1.06,
                          }}
                          whileTap={{
                            scale: success || loading ? 1 : 0.9,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 600,
                            damping: 22,
                          }}
                          className={cn(
                            'flex h-11 items-center justify-center rounded-lg border font-display text-lg transition-all duration-200',
                            isBack
                              ? 'border-rose-300/25 bg-rose-500/5 text-rose-200/80 hover:border-rose-300/50 hover:bg-rose-500/10 hover:text-rose-100'
                              : 'border-white/10 bg-white/[0.04] text-starlight hover:border-rose-300/60 hover:bg-rose-400/10 hover:text-rose-50',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/50',
                            'disabled:cursor-not-allowed disabled:opacity-40',
                          )}
                          style={{
                            textShadow: isBack
                              ? undefined
                              : '0 0 8px rgba(244,114,182,0.35)',
                          }}
                        >
                          {isBack ? '⌫' : k}
                        </motion.button>
                      )
                    })}
                  </div>

                  <div className="mt-2.5 min-h-[1.25rem] text-center">
                    <AnimatePresence mode="wait">
                      {error && !success && (
                        <motion.p
                          key="err"
                          className="text-xs text-rose-300"
                          style={{
                            textShadow: '0 0 10px rgba(244,114,182,0.6)',
                          }}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                        >
                          {error}
                        </motion.p>
                      )}
                      {success && (
                        <motion.p
                          key="ok"
                          className="text-xs font-medium text-emerald-300"
                          style={{
                            textShadow: '0 0 10px rgba(110,231,183,0.6)',
                          }}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          Membuka ruang...
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

function UnlockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 7.5-2" />
    </svg>
  )
}