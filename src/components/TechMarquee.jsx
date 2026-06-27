import {
  SiReact,
  SiRedux,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiWebassembly,
  SiGit,
  SiLeaflet,
  SiMui,
  SiReactrouter,
} from 'react-icons/si'

const tech = [
  { icon: SiReact, label: 'React' },
  { icon: SiRedux, label: 'Redux Toolkit' },
  { icon: SiJavascript, label: 'JavaScript' },
  { icon: SiHtml5, label: 'HTML5' },
  { icon: SiTailwindcss, label: 'Tailwind' },
  { icon: SiWebassembly, label: 'WASM' },
  { icon: SiReactrouter, label: 'React Router' },
  { icon: SiLeaflet, label: 'Leaflet' },
  { icon: SiMui, label: 'Material UI' },
  { icon: SiGit, label: 'Git' },
]

export default function TechMarquee() {
  // Render the list twice so the CSS translateX(-50%) loop is seamless.
  const loop = [...tech, ...tech]

  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee__track">
        {loop.map((t, i) => {
          const Icon = t.icon
          return (
            <span className="marquee__item" key={`${t.label}-${i}`} aria-hidden={i >= tech.length}>
              <Icon className="marquee__icon" />
              {t.label}
            </span>
          )
        })}
      </div>
    </div>
  )
}
