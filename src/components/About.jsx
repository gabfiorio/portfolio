import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionLabel, rise, ease } from './Glass'
import { profile } from '../data'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span className="word" style={{ opacity }}>
      {children}{' '}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef(null)
  const textRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ['start 0.85', 'end 0.5'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  const words = profile.about.split(' ')

  return (
    <section id="sobre" ref={ref} className="section">
      <SectionLabel n="01">Sobre</SectionLabel>

      <div className="about">
        <motion.h2 className="statement" {...rise}>
          Interfaces com <em>propósito</em>,<br /> código com <em>cuidado</em>.
        </motion.h2>

        <div className="about__grid">
          <motion.figure
            className="about__fig"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
              transition={{ duration: 1.4, ease }}
            >
            <div className="about__img">
              <motion.img src="/gabriel.jpg" alt="Foto de Gabriel" style={{ y: imgY }} />
            </div>
            <figcaption className="mono">
              <span>Fig. 01</span>
              <span>Gabriel — Toronto</span>
            </figcaption>
            </motion.div>
          </motion.figure>

          <div className="about__text">
            <p className="about__para" ref={textRef}>
              {words.map((w, i) => (
                <Word key={i} progress={textProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
            </p>
            <motion.p className="about__extra" {...rise}>
              Tenho interesse em desenvolvimento <strong>Full Stack</strong> e estou constantemente aprimorando
              meus conhecimentos em front-end, back-end, banco de dados e engenharia de dados.
            </motion.p>

            <motion.dl className="facts" {...rise}>
              <div><dt className="mono">Foco</dt><dd>Front-end</dd></div>
              <div><dt className="mono">Rumo</dt><dd>Full Stack</dd></div>
              <div><dt className="mono">Estudo</dt><dd>SI</dd></div>
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}
