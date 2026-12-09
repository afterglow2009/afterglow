import { RevealOnScroll } from '@/components/motion/RevealOnScroll'

export function PageHeader({
  eyebrow, title, description,
}: { eyebrow: string; title: string; description?: string }) {
  return (
    <RevealOnScroll>
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.4em] text-soft-lavender/70">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-starlight leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-starlight/60 text-base sm:text-lg">{description}</p>
        )}
      </div>
    </RevealOnScroll>
  )
}