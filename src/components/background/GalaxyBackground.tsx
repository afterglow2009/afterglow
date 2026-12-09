import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion'

interface Particle {
  x: number; y: number; r: number
  vx: number; vy: number
  phase: number; phaseSpeed: number
  kind: 'star' | 'dust'
  hue: number
}

export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0, height = 0
    let particles: Particle[] = []
    let rafId = 0
    let running = true
    let lastTime = performance.now()

    function resize() {
      if (!canvas || !ctx) return
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initParticles()
    }

    function initParticles() {
      const isMobile = width < 768
      const starCount = Math.min(isMobile ? 60 : 120, Math.floor((width * height) / 14000))
      const dustCount = Math.min(isMobile ? 20 : 40, Math.floor((width * height) / 45000))
      particles = []
      for (let i = 0; i < starCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 0.9 + 0.3,
          vx: 0, vy: 0,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: Math.random() * 0.0015 + 0.0006,
          kind: 'star',
          hue: Math.random() > 0.7 ? 270 : 220,
        })
      }
      for (let i = 0; i < dustCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.6 + 0.8,
          vx: (Math.random() - 0.5) * 0.06,
          vy: -0.02 - Math.random() * 0.05,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: Math.random() * 0.002 + 0.001,
          kind: 'dust',
          hue: Math.random() > 0.5 ? 270 : 300,
        })
      }
    }

    function draw(time: number) {
      if (!ctx) return
      const dt = Math.min(time - lastTime, 50)
      lastTime = time
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (p.kind === 'star') {
          p.phase += p.phaseSpeed * dt
          const alpha = 0.55 + 0.45 * Math.sin(p.phase)
          ctx.beginPath()
          ctx.fillStyle = `hsla(${p.hue}, 100%, 88%, ${alpha})`
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          p.phase += p.phaseSpeed * dt
          p.x += p.vx * dt * 0.5
          p.y += p.vy * dt * 0.5
          if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width }
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10

          const glow = 0.35 + 0.3 * Math.sin(p.phase)
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
          g.addColorStop(0, `hsla(${p.hue}, 90%, 80%, ${glow})`)
          g.addColorStop(1, 'hsla(270, 90%, 80%, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      if (running) rafId = requestAnimationFrame(draw)
    }

    function drawStatic() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        if (p.kind === 'star') {
          ctx.beginPath()
          ctx.fillStyle = `hsla(${p.hue}, 100%, 88%, 0.7)`
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
          g.addColorStop(0, `hsla(${p.hue}, 90%, 80%, 0.35)`)
          g.addColorStop(1, 'hsla(270, 90%, 80%, 0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    function stop() {
      running = false
      if (rafId) cancelAnimationFrame(rafId)
    }
    function start() {
      running = true
      lastTime = performance.now()
      if (reduced) drawStatic()
      else rafId = requestAnimationFrame(draw)
    }
    function onVisibility() {
      if (document.hidden) stop()
      else start()
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient (slowly shifting) */}
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 10%, #17112D 0%, transparent 60%),' +
            'radial-gradient(ellipse 70% 50% at 80% 20%, #171F45 0%, transparent 65%),' +
            'radial-gradient(ellipse 90% 70% at 50% 100%, #1a1033 0%, transparent 70%),' +
            '#080817',
          backgroundSize: '200% 200%',
        }}
      />
      {/* Nebula blobs */}
      <div className="absolute -top-32 -left-32 h-[40rem] w-[40rem] rounded-full bg-nebula-purple/20 blur-[120px] animate-float-slow" />
      <div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-galaxy-blue/30 blur-[120px] animate-float-slow"
        style={{ animationDelay: '-3s' }}
      />
      <div
        className="absolute -bottom-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-soft-lavender/10 blur-[100px] animate-float-slow"
        style={{ animationDelay: '-1.5s' }}
      />
      {/* Stars + dust */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
      {/* Vignette for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(8,8,23,0.4) 70%, rgba(8,8,23,0.85) 100%)',
        }}
      />
    </div>
  )
}