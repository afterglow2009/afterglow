import { cn } from '@/lib/utils'

interface Props {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (v: string) => void
}

export function FilterChips({ label, options, value, onChange }: Props) {
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-soft-lavender/60">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs tracking-wide transition-all',
              'border-white/10 bg-white/[0.04] text-starlight/60 hover:border-white/25 hover:text-starlight',
              value === opt.value && 'border-soft-lavender/60 bg-soft-lavender/15 text-starlight',
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}