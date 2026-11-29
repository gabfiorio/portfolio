import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GlassButton, Arrow, ease } from './Glass'
import { profile } from '../data'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // só transform e opacity: barato para a GPU
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.88])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section id="topo" ref={ref} className="hero">
      <motion.div
        className="hero__frame"
        style={{ scale: frameScale }}
        initial={{ clipPath: 'inset(8% 8% 8% 8% round 28px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
        transition={{ duration: 1.8, ease }}
      >
        <motion.img
          src="/hero.webp"
          alt=""
          style={{ y: imgY }}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 2.4, ease }}
        />
        <div className="hero__shade" />
      </motion.div>

      <motion.div className="hero__content" style={{ y: contentY, opacity: fade }}>
        <div className="hero__top mono">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
            Portfólio — Edição 2026
          </motion.span>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            Sistemas de Informação · Front-end
          </motion.span>
        </div>

        <div className="hero__bottom">
          <h1 className="hero__title" aria-label={profile.name}>
            {profile.name.split('').map((c, i) => (
              <span className="mask" key={i}>
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.5 + i * 0.06, duration: 1.2, ease }}
                >
                  {c}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero__side"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1.1, ease }}
          >
            <p className="hero__role">
              <em>{profile.role}</em>
              <br />
              {profile.tagline}
            </p>
            <div className="hero__ctas">
              <GlassButton href="#projetos" variant="primary">
                Ver projetos <Arrow />
              </GlassButton>
              <GlassButton href="#contato">Contato</GlassButton>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.span className="hero__hint mono" style={{ opacity: fade }}>
        ( role ) <i />
      </motion.span>
    </section>
  )
}
