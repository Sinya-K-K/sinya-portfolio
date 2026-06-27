import { motion } from 'framer-motion'
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { profile } from '../data.js'
import CountUp from './CountUp.jsx'
import { spotlight } from '../lib/spotlight.js'

const floatGlyphs = ['</>', '{ }', '( )', '=>', '#', '[ ]', '&&', '::']

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glyphs" aria-hidden="true">
        {floatGlyphs.map((glyph, i) => (
          <motion.span
            key={glyph}
            className="hero__glyph"
            style={{
              top: `${[12, 22, 70, 84, 38, 58, 8, 90][i]}%`,
              left: `${[8, 88, 6, 80, 50, 16, 64, 44][i]}%`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.18, 0.5, 0.18] }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
          >
            {glyph}
          </motion.span>
        ))}
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__badge">
            <span className="hero__dot" /> Available for opportunities
          </span>

          <h1 className="hero__title">
            Hi, I’m <span className="grad-text">{profile.name}</span>
            <br />
            {profile.role}.
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__location">
            <FiMapPin /> {profile.location}
          </div>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View my work <FiArrowRight />
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </div>

          <div className="hero__socials">
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__card spotlight"
          onMouseMove={spotlight}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__card-glow" />
          <pre className="code">
            <code>
{`const sinya = {
  role: "Frontend Developer",
  stack: ["React", "Redux Toolkit",
          "React-Konva", "WASM"],
  focus: "interactive canvas UIs",
  geometry: ["snapping", "offsetting",
             "straight-skeleton"],
  shipping: true,
};`}
              <span className="code__cursor" />
            </code>
          </pre>

          <div className="hero__stats">
            {profile.stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="hero__stat"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <strong>
                  <CountUp value={s.value} />
                </strong>
                <span>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
