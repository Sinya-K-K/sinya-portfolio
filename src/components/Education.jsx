import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { education, certifications } from '../data.js'
import { spotlight } from '../lib/spotlight.js'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Learning & credentials">
      <div className="edu">
        <div className="edu__col">
          {education.map((e, i) => (
            <Reveal
              key={e.school}
              delay={i * 0.08}
              className="edu__card spotlight"
              onMouseMove={spotlight}
            >
              <h3>{e.school}</h3>
              <p className="edu__detail">{e.detail}</p>
              <p className="edu__meta">
                {e.location} · {e.period}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="edu__certs spotlight" delay={0.1} onMouseMove={spotlight}>
          <h3>Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
