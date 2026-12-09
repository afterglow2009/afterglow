import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'interactive'
  glow?: boolean
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', glow = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'relative rounded-glass border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-glass',
        variant === 'interactive' &&
          'transition-all duration-300 hover:border-white/20 hover:bg-white/[0.09] hover:shadow-glow cursor-pointer',
        glow && 'animate-pulse-glow',
        className,
      )}
      {...props}
    />
  ),
)
GlassCard.displayName = 'GlassCard'