import { GlassCard } from '@/components/ui/GlassCard'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'

interface Props {
  title: string
  description: string
  block: string
}

export function PlaceholderPage({ title, description, block }: Props) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-24">
      <RevealOnScroll>
        <p className="text-xs uppercase tracking-[0.4em] text-soft-lavender/70">{block}</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl text-starlight">{title}</h1>
        <p className="mt-4 text-starlight/60 max-w-2xl">{description}</p>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <GlassCard className="mt-10 p-8">
          <p className="text-starlight/70">
            This page is reserved. Its content will arrive in a later block, once the
            data layer (Firestore, R2, auth) is in place.
          </p>
        </GlassCard>
      </RevealOnScroll>
    </div>
  )
}