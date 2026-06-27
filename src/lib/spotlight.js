// Tracks the cursor inside an element and exposes its position as CSS custom
// properties (--mx / --my), used to drive the radial "spotlight" glow on cards.
export function spotlight(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
  el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
}
