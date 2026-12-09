import { useNavigate } from 'react-router-dom'
import { GlassButton } from '@/components/ui/GlassButton'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="font-display text-6xl text-soft-lavender/40">404</p>
      <h1 className="mt-4 font-display text-3xl text-starlight">This memory isn’t here.</h1>
      <p className="mt-3 text-starlight/60">
        Maybe it drifted. Maybe it was never written. Either way — let’s go back.
      </p>
      <div className="mt-8 flex justify-center">
        <GlassButton variant="primary" onClick={() => navigate('/')}>Return home</GlassButton>
      </div>
    </div>
  )
}