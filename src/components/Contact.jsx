import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { FiMail, FiPhone, FiLinkedin, FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../data.js'
import { spotlight } from '../lib/spotlight.js'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something">
      <Reveal className="contact">
        <p className="contact__lead">
          I’m open to frontend roles and interesting projects. The fastest way to reach me is email.
        </p>
        <div className="contact__grid">
          <a className="contact__card spotlight" onMouseMove={spotlight} href={`mailto:${profile.email}`}>
            <FiMail />
            <div>
              <strong>Email</strong>
              <span>{profile.email}</span>
            </div>
            <FiArrowUpRight className="contact__arrow" />
          </a>
          <a
            className="contact__card spotlight"
            onMouseMove={spotlight}
            href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
          >
            <FiPhone />
            <div>
              <strong>Phone</strong>
              <span>{profile.phone}</span>
            </div>
            <FiArrowUpRight className="contact__arrow" />
          </a>
          <a
            className="contact__card spotlight"
            onMouseMove={spotlight}
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
            <div>
              <strong>LinkedIn</strong>
              <span>Connect with me</span>
            </div>
            <FiArrowUpRight className="contact__arrow" />
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
