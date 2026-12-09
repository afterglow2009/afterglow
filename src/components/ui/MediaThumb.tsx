import { cn } from '@/lib/utils'
import type { ContentCategory } from '@/types/content'

const GRADIENT: Record<ContentCategory, string> = {
  childhood: 'from-amber-400/40 via-orange-400/25 to-rose-400/35',
  family: 'from-rose-400/40 via-pink-400/25 to-purple-400/35',
  friends: 'from-sky-400/40 via-cyan-400/25 to-blue-400/35',
  school: 'from-emerald-400/40 via-teal-400/25 to-cyan-400/35',
  personal: 'from-violet-400/40 via-purple-400/25 to-fuchsia-400/35',
  travel: 'from-cyan-400/40 via-blue-400/25 to-indigo-400/35',
  achievements: 'from-yellow-400/40 via-amber-400/25 to-orange-400/35',
  special_days: 'from-pink-400/40 via-rose-400/25 to-red-400/35',
  milestones: 'from-violet-400/40 via-purple-400/25 to-indigo-400/35',
  reflections: 'from-indigo-400/40 via-violet-400/25 to-purple-400/35',
}

const ASPECT: Record<string, string> = {
  square: 'aspect-square',
  landscape: 'aspect-video',
  portrait: 'aspect-[3/4]',
}

interface Props {
  category: ContentCategory
  aspect?: keyof typeof ASPECT
  label?: string
  className?: string
  isVideo?: boolean
}

export function MediaThumb({ category, aspect = 'landscape', label, className, isVideo }: Props) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-xl',
        ASPECT[aspect],
        'bg-gradient-to-br',
        GRADIENT[category],
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4) 0%, transparent 40%),' +
            'radial-gradient(circle at 80% 70%, rgba(187,165,255,0.4) 0%, transparent 50%)',
        }}
      />
      {label && (
        <span className="absolute bottom-2 left-3 text-[10px] uppercase tracking-widest text-starlight/70">
          {label}
        </span>
      )}
      {isVideo && (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-starlight text-lg">
          ▶
        </span>
      )}
    </div>
  )
}