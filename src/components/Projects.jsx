import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GlassButton, Arrow, SectionLabel, rise, ease } from './Glass'
import { projects, githubRepos, links } from '../data'

function Project({ p, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // a janela cresce e se endireita ao entrar na tela; só transform = leve
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.86, 1])
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [14, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  return (
    <article ref={ref} className="showcase">
      <div className="showcase__head">
        <span className="mono showcase__n">({String(i + 1).padStart(2, '0')})</span>
        <motion.h3 className="showcase__title" {...rise}>{p.title}</motion.h3>
        <span className="mono showcase__type">{p.type}</span>
      </div>

      <div className="showcase__stage">
        <motion.div className="window" style={{ scale, rotateX }}>
          <div className="window__bar">
            <i /><i /><i />
            <span className="mono">{p.title.toLowerCase().replace(/\s+/g, '-')}</span>
          </div>
          <div className="window__screen">
            <motion.img src={p.image} alt={`Tela do ${p.title}`} style={{ y }} loading="lazy" />
          </div>
        </motion.div>
      </div>

      <motion.div className="showcase__info" {...rise}>
        <p>{p.text}</p>
        <div className="showcase__side">
          <ul className="showcase__tags mono">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {p.link && p.link !== '#' && (
            <GlassButton href={p.link}>Ver projeto <Arrow dir="diag" /></GlassButton>
          )}
        </div>
      </motion.div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projetos" className="section">
      <SectionLabel n="04">Projetos selecionados</SectionLabel>
      <motion.h2 className="statement" {...rise}>
        Coisas que <em>construí</em>.
      </motion.h2>
      <div className="showcases">
        {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
      </div>

      <div className="more">
        <div className="more__intro">
          <span className="mono more__kicker">Também no GitHub</span>
          <motion.p className="more__text" {...rise}>
            Além dos destaques, meu GitHub reúne trabalhos da faculdade e estudos: de <em>data warehouse</em> e
            análise OLAP em Python a apps em Flutter, sites em HTML e CSS e exercícios em Java. É onde eu
            experimento, erro e aprendo.
          </motion.p>
          <GlassButton href={links.github}>Ver GitHub completo <Arrow dir="diag" /></GlassButton>
        </div>

        <ul className="repos">
          {githubRepos.map((r, i) => (
            <motion.li
              key={r.repo}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.05, ease }}
            >
              <a href={`https://github.com/gabfiorio/${r.repo}`} target="_blank" rel="noreferrer" className="repo">
                <span className="repo__name">{r.name}</span>
                <span className="repo__text">{r.text}</span>
                <span className="repo__lang mono">{r.lang}</span>
                <span className="repo__arrow"><Arrow dir="diag" /></span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
