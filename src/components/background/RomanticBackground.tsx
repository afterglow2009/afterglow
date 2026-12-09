import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion'

interface Particle {
  x: number; y: number; r: number
  vx: number; vy: number
  phase: number; phaseSpeed: number
  hue: number; alpha: number
}

export function RomanticBackground() {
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
      init()
    }

    function init() {
      const isMobile = width < 768
      const count = Math.min(isMobile ? 45 : 90, Math.floor((width * height) / 22000))
      particles = []
      for (let i = 0; i < count; i++) {
        // Rose (340), pink (320), lavender (280), warm gold (45)
        const huePool = [340, 335, 320, 280, 45]
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.5,
          vx: (Math.random() - 0.5) * 0.04,
          vy: -0.01 - Math.random() * 0.03,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: Math.random() * 0.0012 + 0.0005,
          hue: huePool[Math.floor(Math.random() * huePool.length)],
          alpha: Math.random() * 0.4 + 0.4,
        })
      }
    }

    function draw(time: number) {
      if (!ctx) return
      const dt = Math.min(time - lastTime, 50)
      lastTime = time
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.phase += p.phaseSpeed * dt
        p.x += p.vx * dt * 0.4
        p.y += p.vy * dt * 0.4
        if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width }
        if (p.x < -12) p.x = width + 12
        if (p.x > width + 12) p.x = -12

        const shimmer = 0.6 + 0.4 * Math.sin(p.phase)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 8)
        g.addColorStop(0, `hsla(${p.hue}, 90%, 82%, ${p.alpha * shimmer})`)
        g.addColorStop(1, `hsla(${p.hue}, 90%, 82%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 8, 0, Math.PI * 2)
        ctx.fill()
      }
      if (running) rafId = requestAnimationFrame(draw)
    }

    function drawStatic() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 8)
        g.addColorStop(0, `hsla(${p.hue}, 90%, 82%, ${p.alpha * 0.7})`)
        g.addColorStop(1, `hsla(${p.hue}, 90%, 82%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 8, 0, Math.PI * 2)
        ctx.fill()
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
      {/* Warm base gradient */}
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 10%, #2a0d24 0%, transparent 60%),' +
            'radial-gradient(ellipse 70% 55% at 80% 15%, #3b1330 0%, transparent 65%),' +
            'radial-gradient(ellipse 90% 70% at 50% 100%, #1a0a1c 0%, transparent 70%),' +
            '#0d0512',
          backgroundSize: '200% 200%',
        }}
      />
      {/* Warm nebula blobs */}
      <div
        className="absolute -top-32 -left-32 h-[42rem] w-[42rem] rounded-full blur-[130px] animate-float-slow"
        style={{ backgroundColor: 'rgba(244, 114, 182, 0.15)' }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full blur-[130px] animate-float-slow"
        style={{ backgroundColor: 'rgba(232, 121, 168, 0.12)', animationDelay: '-3s' }}
      />
      <div
        className="absolute -bottom-40 left-1/4 h-[32rem] w-[32rem] rounded-full blur-[110px] animate-float-slow"
        style={{ backgroundColor: 'rgba(251, 191, 36, 0.08)', animationDelay: '-1.5s' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 block" />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 0%, rgba(13,5,18,0.4) 70%, rgba(13,5,18,0.9) 100%)',
        }}
      />
    </div>
  )
}