import { useEffect } from 'react'
import { Outlet, useNavigate, NavLink } from 'react-router-dom'
import { useAuth, logoutAdmin } from '@/lib/auth'
import { cn } from '@/lib/utils'

const MENU = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/memories', label: 'My Life: Memories' },
  { to: '/admin/timeline', label: 'My Life: Timeline' },
  { to: '/admin/journal', label: 'My Life: Journal' },
  { to: '/admin/her-chapters', label: 'Her Chapter' },
]

export function AdminLayout() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login')
    }
  }, [user, loading, navigate])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-starlight">
        Memuat...
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex min-h-screen bg-deep-space">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-midnight-purple/40 p-4 flex flex-col backdrop-blur-xl">
        <div className="mb-8 px-2">
          <h2 className="font-display text-xl text-starlight">AFTERGLOW</h2>
          <p className="text-[10px] uppercase tracking-widest text-soft-lavender/60">
            Admin Panel
          </p>
        </div>

        <nav className="flex-1 space-y-1">
          {MENU.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-soft-lavender/15 text-starlight font-medium'
                    : 'text-starlight/60 hover:bg-white/5 hover:text-starlight',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 border-t border-white/10 pt-4">
          <p className="px-2 text-xs text-starlight/40 truncate">
            {user.email}
          </p>
          <button
            onClick={() => {
              logoutAdmin()
              navigate('/')
            }}
            className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-rose-400 hover:bg-rose-400/10 transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}