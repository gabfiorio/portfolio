import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { profile } from '../data'

const items = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'stack', label: 'Stack' },
  { id: 'jornada', label: 'Jornada' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

export default function Nav() {
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ;['topo', ...items.map((i) => i.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <motion.header
        className="nav"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#topo" className="nav__logo">
          {profile.name}<sup>©26</sup>
        </a>
        <nav className="nav__links glass">
          {items.map((i) => (
            <a key={i.id} href={`#${i.id}`} className={active === i.id ? 'is-active' : ''}>
              {active === i.id && (
                <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span>{i.label}</span>
            </a>
          ))}
        </nav>
        <span className="nav__status mono">
          <i className="dot" /> Disponível
        </span>
      </motion.header>
    </>
  )
}
