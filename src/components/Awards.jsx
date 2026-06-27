import { motion } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { FiAward } from 'react-icons/fi'
import { awards } from '../data.js'
import { spotlight } from '../lib/spotlight.js'

export default function Awards() {
  return (
    <Section id="awards" eyebrow="Recognition" title="Awards & honors">
      <div className="awards">
        {awards.map((a, i) => (
          <Reveal
            key={a}
            delay={i * 0.05}
            className="award spotlight"
            onMouseMove={spotlight}
          >
            <motion.span
              className="award__icon"
              whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
              transition={{ duration: 0.5 }}
            >
              <FiAward />
            </motion.span>
            <span>{a}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
