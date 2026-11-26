import { useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import Art from './Art.jsx'

// Horizontal gallery using native overflow scrolling + scroll-snap.
// No scroll hijacking, works with touch, trackpad, keyboard, and buttons.
export default function Gallery({ items, inline = false, label = 'Gallery' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [prog, setProg] = useState(0)

  const onScroll = () => {
    const el = ref.current
    const max = el.scrollWidth - el.clientWidth
    setProg(max > 0 ? el.scrollLeft / max : 0)
  }
  const by = (dir) =>
    ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })

  return (
    <div className={`gallery ${inline ? 'inline' : ''}`}>
      <div className="gallery-ctrls" role="group" aria-label="Gallery controls">
        <button className="round-btn" onClick={() => by(-1)} aria-label="Scroll gallery left">←</button>
        <button className="round-btn" onClick={() => by(1)} aria-label="Scroll gallery right">→</button>
      </div>
      <ul className="gallery-track" ref={ref} onScroll={onScroll} tabIndex={0} aria-label={`${label}, scrolls horizontally`}>
        {items.map((it, i) => (
          <li key={it.title}>
            <figure>
              <div className="gallery-art">
                <Art tone={it.tone} image={it.image} seed={i + 3} alt={it.title} label="Campaign visual placeholder" />
              </div>
              <figcaption>
                <strong>{it.title}</strong>
                <span>{it.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="gallery-bar" aria-hidden="true">
        <i style={{ marginLeft: `${prog * 70}%` }} />
      </div>
    </div>
  )
}
