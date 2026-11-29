import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GlassButton, Arrow, ease } from './Glass'
import { links, profile } from '../data'

export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-18%', '0%'])
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.88, 1])

  const lines = [['Vamos', 'construir'], ['algo', 'juntos?']]

  return (
    <section id="contato" ref={ref} className="contact">
      <motion.div className="contact__frame" style={{ scale: frameScale }}>
        <motion.img src="/hero.webp" alt="" style={{ y: imgY }} />
        <div className="contact__shade" />
      </motion.div>

      <div className="contact__inner">
        <span className="mono contact__kicker">05 — Contato</span>
        <motion.h2 className="contact__title" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          {lines.map((line, li) => (
            <span key={li} className="contact__line">
              {line.map((w, wi) => (
                <span className="mask" key={wi}>
                  <motion.span
                    variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
                    transition={{ duration: 1.1, delay: li * 0.15 + wi * 0.07, ease }}
                  >
                    {li === 1 && wi === 0 ? <em>{w}</em> : w}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </motion.h2>
        <motion.div
          className="contact__btns"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1, ease }}
        >
          <GlassButton href={links.linkedin} variant="primary">LinkedIn <Arrow dir="diag" /></GlassButton>
          <GlassButton href={links.github}>GitHub</GlassButton>
        </motion.div>
      </div>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#topo">Voltar ao topo <Arrow dir="up" /></a>
        <span>Feito com React</span>
      </footer>
    </section>
  )
}
