import { motion } from 'framer-motion'
import Section from './Section.jsx'
import { projects } from '../data.js'
import { spotlight } from '../lib/spotlight.js'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I’ve built">
      <div className="projects">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            className="project spotlight"
            onMouseMove={spotlight}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <div className="project__top">
              <span className="project__period">{p.period}</span>
            </div>
            <h3 className="project__title">{p.title}</h3>
            <p className="project__subtitle">{p.subtitle}</p>
            <p className="project__desc">{p.description}</p>
            <div className="project__tags">
              {p.tags.map((t) => (
                <span key={t} className="tag tag--soft">
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
