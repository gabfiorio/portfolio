import { motion } from 'framer-motion'
import { SectionLabel, rise, ease } from './Glass'
import { journey } from '../data'

export default function Journey() {
  return (
    <section id="jornada" className="section">
      <SectionLabel n="03">Jornada</SectionLabel>

      <motion.h2 className="statement" {...rise}>
        O caminho <em>até aqui</em>.
      </motion.h2>

      <div className="rows">
        {journey.map((j, i) => (
          <motion.div
            key={j.title}
            className="row journey-row"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, delay: i * 0.08, ease }}
          >
            <span className="row__n mono">{j.when}</span>
            <div className="row__main">
              <h3>{j.title}</h3>
              <span className="journey-row__place mono">{j.place}</span>
            </div>
            <p className="journey-row__text">{j.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
