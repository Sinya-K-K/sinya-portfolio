import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

// Animates a numeric value from 0 → target when it scrolls into view.
// Accepts strings like "4+", "70%", "25%" and preserves the suffix.
export default function CountUp({ value, duration = 1.6 }) {
  const match = String(value).match(/^([\d.]+)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = match ? match[2] : String(value)
  const decimals = match && match[1].includes('.') ? 1 : 0

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
