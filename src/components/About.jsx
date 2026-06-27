import { motion } from 'framer-motion'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile, strengths } from '../data.js'
import profilePhoto from '../assets/profile.jpg'

const codeGlyphs = ['</>', '{ }', '( )', '=>', '#', '[ ]']

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="about">
        <Reveal className="about__photo-col">
          <div className="about__photo">
            <span className="about__ring" />
            <span className="about__ring about__ring--2" />
            <div className="about__photo-inner">
              <img src={profilePhoto} alt={profile.name} loading="lazy" />
              <span className="about__photo-glow" />
            </div>

            {codeGlyphs.map((glyph, i) => (
              <motion.span
                key={glyph}
                className="about__glyph"
                style={{
                  top: `${[6, 14, 78, 86, 40, 50][i]}%`,
                  left: `${[78, 6, 12, 82, -6, 96][i]}%`,
                }}
                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.3,
                }}
              >
                {glyph}
              </motion.span>
            ))}

            <motion.span
              className="about__badge-float"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="about__badge-dot" /> Frontend Developer
            </motion.span>
          </div>
        </Reveal>

        <div className="about__info">
          <Reveal className="about__text" delay={0.05}>
            <p>{profile.summary}</p>
            <div className="about__chips">
              {strengths.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="about__panel" delay={0.12}>
            <ul className="about__list">
              <li>
                <strong>Now</strong>
                <span>Frontend Developer @ EnergyScape Renewables</span>
              </li>
              <li>
                <strong>Specialty</strong>
                <span>Interactive canvas & CAD-like UIs in React</span>
              </li>
              <li>
                <strong>Toolkit</strong>
                <span>React · Redux Toolkit · React-Konva · WASM</span>
              </li>
              <li>
                <strong>Based in</strong>
                <span>{profile.location}</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
