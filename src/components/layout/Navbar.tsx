import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { GlassButton } from '@/components/ui/GlassButton'
import { cn } from '@/lib/utils'
import {
  HerChapterLockModal,
  LockIcon,
} from '@/components/her-chapter/HerChapterLockModal'
import { saveChapterSession } from '@/lib/herChapterLock'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/biography', label: 'Biography' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/memories', label: 'Memories' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/journal', label: 'Journal' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [pinOpen, setPinOpen] = useState(false)
  const navigate = useNavigate()

  const openPin = () => {
    setOpen(false)
    setPinOpen(true)
  }

  const handleUnlock = (payload: { slug: string; sessionToken: string }) => {
    saveChapterSession(payload.slug, payload.sessionToken)
    setPinOpen(false)
    navigate('/her-chapter/home')
  }

  return (
    <>
      <header className="sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mt-4 flex items-center justify-between rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 shadow-glass backdrop-blur-xl">
            <Link to="/" className="flex items-center gap-2 px-2">
              <span className="h-2 w-2 rounded-full bg-soft-lavender shadow-glow" />
              <span className="font-display text-lg tracking-[0.2em] text-starlight">
                AFTERGLOW
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-4 py-2 text-sm text-starlight/70 transition-colors hover:text-starlight',
                      isActive && 'bg-white/[0.08] text-starlight',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={openPin}
                aria-label="Buka Her Chapter"
                title="Her Chapter"
                className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/20 bg-rose-200/5 text-rose-200/80 transition-all hover:bg-rose-200/10 hover:text-rose-100 hover:shadow-[0_0_16px_rgba(244,114,182,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60"
              >
                <LockIcon className="h-4 w-4" />
              </button>
            </nav>

            <div className="hidden lg:block">
              <GlassButton
                size="sm"
                variant="primary"
                disabled
                title="Admin (Blok 5)"
              >
                Admin
              </GlassButton>
            </div>

            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-starlight lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className="text-xl leading-none">{open ? '×' : '☰'}</span>
            </button>
          </div>

          {open && (
            <div className="mt-2 rounded-2xl border border-white/10 bg-midnight-purple/70 p-2 shadow-glass backdrop-blur-xl lg:hidden">
              <nav className="flex flex-col">
                {NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-sm text-starlight/70 transition-colors hover:bg-white/[0.05] hover:text-starlight',
                        isActive && 'bg-white/[0.08] text-starlight',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button
                  type="button"
                  onClick={openPin}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm text-rose-200/80 transition-colors hover:bg-white/[0.05] hover:text-rose-100"
                >
                  <LockIcon className="h-4 w-4" />
                  Her Chapter
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <HerChapterLockModal
        open={pinOpen}
        onClose={() => setPinOpen(false)}
        onUnlock={handleUnlock}
      />
    </>
  )
}