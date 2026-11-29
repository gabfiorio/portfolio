import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Liquid glass: brilho especular segue o mouse + leve efeito magnético
export function useGlassPointer(strength = 0.25) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18 })
  const sy = useSpring(y, { stiffness: 220, damping: 18 })

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = e.clientX - r.left
    const py = e.clientY - r.top
    el.style.setProperty('--mx', `${px}px`)
    el.style.setProperty('--my', `${py}px`)
    x.set((px - r.width / 2) * strength)
    y.set((py - r.height / 2) * strength)
  }
  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }
  return { ref, style: { x: sx, y: sy }, onPointerMove, onPointerLeave }
}

export function GlassButton({ children, href, variant = '', className = '', ...rest }) {
  const g = useGlassPointer(0.25)
  const isExternal = href && href.startsWith('http')
  return (
    <motion.a
      ref={g.ref}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={`glass glass-btn ${variant} ${className}`}
      style={g.style}
      onPointerMove={g.onPointerMove}
      onPointerLeave={g.onPointerLeave}
      whileTap={{ scale: 0.95 }}
      {...rest}
    >
      <span className="glass-btn__label">{children}</span>
    </motion.a>
  )
}

export function Arrow({ dir = 'right' }) {
  const rot = { right: 0, up: -90, diag: -45 }[dir]
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" style={{ rotate: `${rot}deg` }}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  )
}

// Rótulo de seção: número mono + nome + linha fina que se desenha
export function SectionLabel({ n, children }) {
  return (
    <div className="label">
      <span className="label__n">{n}</span>
      <span className="label__t">{children}</span>
      <motion.span
        className="label__rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

export const ease = [0.22, 1, 0.36, 1]
export const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8%' },
  transition: { duration: 1.1, ease },
}
