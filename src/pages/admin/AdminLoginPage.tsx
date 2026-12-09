import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { loginAdmin } from '@/lib/auth'
import { GlassCard } from '@/components/ui/GlassCard'
import { GlassButton } from '@/components/ui/GlassButton'

export function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await loginAdmin(email, password)
      navigate('/admin')
    } catch (err: any) {
      setError('Email atau password salah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <GlassCard className="p-8">
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl text-starlight">Admin Login</h1>
            <p className="mt-2 text-sm text-starlight/50">Khusus untuk pemilik AFTERGLOW.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none focus:ring-1 focus:ring-soft-lavender/50"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-soft-lavender/70 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-starlight focus:border-soft-lavender/50 focus:outline-none focus:ring-1 focus:ring-soft-lavender/50"
              />
            </div>

            {error && (
              <p className="text-sm text-rose-400 bg-rose-400/10 p-2 rounded">
                {error}
              </p>
            )}

            <GlassButton
              type="submit"
              variant="primary"
              className="w-full mt-4"
              disabled={loading}
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </GlassButton>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  )
}