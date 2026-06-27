import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve worked">
      <div className="timeline">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08} className="timeline__item">
            <div className="timeline__marker">
              <span className={`timeline__dot ${job.current ? 'is-current' : ''}`} />
            </div>
            <div className="timeline__card">
              <div className="timeline__top">
                <div>
                  <h3>{job.role}</h3>
                  <p className="timeline__company">
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className={`timeline__period ${job.current ? 'is-current' : ''}`}>
                  {job.period}
                </span>
              </div>
              <ul className="timeline__list">
                {job.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
