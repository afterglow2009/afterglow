import { GlassCard } from './GlassCard'

export function EmptyState({
  title, message,
}: { title: string; message: string }) {
  return (
    <GlassCard className="p-10 text-center">
      <p className="font-display text-2xl text-starlight/80">{title}</p>
      <p className="mt-2 text-sm text-starlight/50 max-w-md mx-auto">{message}</p>
    </GlassCard>
  )
}