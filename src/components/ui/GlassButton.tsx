import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-lavender/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space',
        'disabled:opacity-50 disabled:pointer-events-none',
        size === 'sm' && 'px-4 py-2 text-sm',
        size === 'md' && 'px-6 py-3 text-sm',
        size === 'lg' && 'px-8 py-4 text-base',
        variant === 'default' &&
          'border border-white/15 bg-white/[0.06] text-starlight backdrop-blur-md hover:bg-white/[0.1] hover:border-white/25',
        variant === 'primary' &&
          'bg-gradient-to-r from-nebula-purple to-soft-lavender text-deep-space shadow-glow hover:shadow-[0_0_32px_rgba(187,165,255,0.55)] hover:brightness-110',
        variant === 'ghost' && 'text-soft-lavender hover:bg-white/[0.05]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
)
GlassButton.displayName = 'GlassButton'