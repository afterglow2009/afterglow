import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useChapter } from '@/hooks/useChapter'
import { logoutChapter } from '@/lib/herChapterLock'

const CHAPTER_NAV = [
  { to: 'home', label: 'Home' },
  { to: 'story', label: 'Our Story' },
  { to: 'timeline', label: 'Timeline' },
  { to: 'memories', label: 'Memories' },
  { to: 'gallery', label: 'Gallery' },
  { to: 'letters', label: 'Letters' },
  { to: 'reflections', label: 'Reflections' },
]

export function HerChapterNavbar() {
  const [open, setOpen] = useState(false)
  const { chapter } = useChapter()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutChapter()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 flex items-center justify-between rounded-full border border-rose-200/15 bg-rose-950/20 px-4 py-2 shadow-glass backdrop-blur-xl">
          <Link
            to={chapter ? '/her-chapter/home' : '/'}
            className="flex items-center gap-2 px-2"
          >
            <span className="h-2 w-2 rounded-full bg-rose-300 shadow-[0_0_12px_rgba(244,114,182,0.6)]" />
            <span className="font-display text-sm tracking-[0.25em] text-rose-50/90">
              {chapter ? chapter.name.toUpperCase() : 'HER CHAPTER'}
            </span>
          </Link>

          {chapter && (
            <nav className="hidden items-center gap-1 lg:flex">
              {CHAPTER_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={`/her-chapter/${item.to}`}
                  end={item.to === 'home'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-3 py-2 text-xs tracking-wide text-rose-100/60 transition-colors hover:text-rose-50',
                      isActive && 'bg-rose-200/10 text-rose-50',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-rose-100/60 transition-colors hover:border-rose-300/40 hover:bg-white/[0.08] hover:text-rose-50"
            >
              <span aria-hidden>←</span>
              <span>Logout</span>
            </button>
          </div>

          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-rose-50 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="text-lg leading-none">{open ? '×' : '☰'}</span>
          </button>
        </div>

        {open && (
          <div className="mt-2 rounded-2xl border border-rose-200/15 bg-rose-950/40 p-2 shadow-glass backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col">
              {chapter &&
                CHAPTER_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={`/her-chapter/${item.to}`}
                    end={item.to === 'home'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-sm text-rose-100/60 transition-colors hover:bg-white/[0.05] hover:text-rose-50',
                        isActive && 'bg-rose-200/10 text-rose-50',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  handleLogout()
                }}
                className="rounded-xl px-4 py-3 text-left text-sm text-rose-100/60 hover:bg-white/[0.05] hover:text-rose-50"
              >
                ← Logout
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}