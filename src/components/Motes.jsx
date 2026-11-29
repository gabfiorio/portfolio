import { useEffect, useRef } from 'react'

// Poucas partículas douradas, desenhadas a partir de um sprite pré-renderizado (leve)
export default function Motes() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    let particles = []

    // sprite desenhado uma única vez
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 32
    const sctx = sprite.getContext('2d')
    const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255, 232, 196, 1)')
    g.addColorStop(0.25, 'rgba(255, 214, 160, 0.45)')
    g.addColorStop(1, 'rgba(255, 200, 140, 0)')
    sctx.fillStyle = g
    sctx.fillRect(0, 0, 32, 32)

    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      s: Math.random() * 7 + 4,
      vy: -(Math.random() * 0.22 + 0.06),
      phase: Math.random() * Math.PI * 2,
      tw: Math.random() * 0.015 + 0.004,
    })

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      const count = Math.min(36, Math.round((w * h) / 45000))
      particles = Array.from({ length: count }, () => spawn(true))
    }

    let visible = true
    const onVis = () => { visible = !document.hidden }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.phase += p.tw
        p.x += Math.sin(p.phase) * 0.18
        p.y += p.vy
        if (p.y < -12) Object.assign(p, spawn(false))
        ctx.globalAlpha = 0.25 + Math.sin(p.phase * 2) * 0.2 + 0.2
        ctx.drawImage(sprite, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={canvasRef} className="motes" aria-hidden="true" />
}
