import { Reveal } from './Reveal.jsx'
import Art from './Art.jsx'

// All items shown at once in a responsive grid that fits the page —
// no horizontal scrolling at any screen size.
export default function Gallery({ items, label = 'Gallery' }) {
  return (
    <ul className="gallery-grid" aria-label={label}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % 4) * 0.06} y={20}>
          <figure>
            <div className="gallery-art">
              <Art tone={it.tone} image={it.image} seed={i + 3} alt={it.title} label="Placeholder" />
            </div>
            <figcaption>
              <strong>{it.title}</strong>
              <span>{it.caption}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </ul>
  )
}
