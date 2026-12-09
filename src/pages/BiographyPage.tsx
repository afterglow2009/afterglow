import { useBiography } from '@/hooks/useContent'
import { PageHeader } from '@/components/ui/PageHeader'
import { GlassCard } from '@/components/ui/GlassCard'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup'

export function BiographyPage() {
  const { data: biography, loading } = useBiography()

  if (loading || !biography) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-starlight">
        Memuat biografi...
      </div>
    )
  }

  const sections = [...biography.sections].sort((a, b) => a.order - b.order)

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <PageHeader eyebrow="My Life · Biography" title="Tentang Aku" description="Sedikit tentang siapa, dari mana, dan apa yang sedang dipelajari." />
      
      <RevealOnScroll delay={0.1}>
        <GlassCard className="mt-12 p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="shrink-0">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-gradient-to-br from-nebula-purple/60 via-soft-lavender/40 to-galaxy-blue/40 flex items-center justify-center shadow-glow">
                <span className="font-display text-3xl text-starlight">A</span>
              </div>
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl text-starlight leading-snug">{biography.intro}</p>
            </div>
          </div>
        </GlassCard>
      </RevealOnScroll>

      <section className="mt-16 space-y-8">
        {sections.map((s, i) => (
          <RevealOnScroll key={s.id} delay={i * 0.05}>
            <GlassCard className="p-8">
              <h2 className="font-display text-2xl text-starlight">{s.heading}</h2>
              <p className="mt-4 text-starlight/70 leading-relaxed whitespace-pre-line">{s.body}</p>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </section>

      <section className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <RevealOnScroll delay={0.05}>
          <GlassCard className="p-8 h-full">
            <h3 className="text-xs uppercase tracking-[0.3em] text-soft-lavender/70">Minat</h3>
            <StaggerGroup className="mt-4 flex flex-wrap gap-2">
              {biography.interests.map((it) => (
                <StaggerItem key={it}>
                  <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-starlight/80">{it}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </GlassCard>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <GlassCard className="p-8 h-full">
            <h3 className="text-xs uppercase tracking-[0.3em] text-soft-lavender/70">Nilai</h3>
            <StaggerGroup className="mt-4 flex flex-wrap gap-2">
              {biography.values.map((v) => (
                <StaggerItem key={v}>
                  <span className="inline-block rounded-full border border-soft-lavender/30 bg-soft-lavender/10 px-3 py-1.5 text-sm text-starlight">{v}</span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </GlassCard>
        </RevealOnScroll>
      </section>
    </div>
  )
}