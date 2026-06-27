import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal>
          <div className="section__head">
            {eyebrow && <span className="section__eyebrow">{eyebrow}</span>}
            <h2 className="section__title">{title}</h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
