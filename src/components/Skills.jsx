import { motion } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data.js'
import { spotlight } from '../lib/spotlight.js'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I work with">
      <div className="skills">
        {skills.map((group, i) => (
          <Reveal
            key={group.group}
            delay={i * 0.08}
            className="skills__card spotlight"
            onMouseMove={spotlight}
          >
            <h3>{group.group}</h3>
            <div className="skills__tags">
              {group.items.map((item, j) => (
                <motion.span
                  key={item}
                  className="tag"
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 + j * 0.04 }}
                  whileHover={{ y: -3 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
