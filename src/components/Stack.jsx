import { motion } from 'framer-motion'
import { SectionLabel, rise, ease } from './Glass'
import { stacks } from '../data'

const names = {
  html: 'HTML', css: 'CSS', js: 'JavaScript', ts: 'TypeScript', react: 'React', vite: 'Vite',
  nodejs: 'Node.js', express: 'Express', python: 'Python', postgres: 'PostgreSQL', mysql: 'MySQL',
  git: 'Git', github: 'GitHub', vscode: 'VS Code', docker: 'Docker', linux: 'Linux',
}
const icon = (i) => `https://skillicons.dev/icons?i=${i}`

export default function Stack() {
  return (
    <section id="stack" className="section">
      <SectionLabel n="02">Tecnologias & ferramentas</SectionLabel>

      <motion.h2 className="statement" {...rise}>
        Minha <em>caixa de ferramentas</em>.
      </motion.h2>

      <div className="rows">
        {stacks.map((s, idx) => (
          <motion.div
            key={s.title}
            className="row stack-row"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, delay: idx * 0.08, ease }}
          >
            <span className="row__n mono">{s.kicker}</span>
            <div className="row__main">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
            <div className="stack-row__icons">
              {s.icons.map((i) => (
                <div key={i} className="ico" title={names[i]}>
                  <img src={icon(i)} alt={names[i]} loading="lazy" />
                  <span className="ico__tip mono">{names[i]}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
