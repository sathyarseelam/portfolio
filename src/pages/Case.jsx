import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Reveal, SplitHeading } from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import ExpandFrame from '../components/ExpandFrame.jsx'
import Gallery from '../components/Gallery.jsx'
import Contact from '../components/Contact.jsx'
import { cases, gallery } from '../data.js'

function Block({ b }) {
  switch (b.type) {
    case 'p':
      return <Reveal as="p" className="prose">{b.text}</Reveal>
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul'
      return (
        <Reveal className="block-list-wrap">
          {b.title && <h3 className="list-title">{b.title}</h3>}
          <L className={`block-list ${b.ordered ? 'ordered' : ''}`}>
            {b.items.map((it) => <li key={it}>{it}</li>)}
          </L>
        </Reveal>
      )
    }
    case 'callout':
      return (
        <Reveal className="callout">
          <strong>{b.label}</strong>
          <p>{b.text}</p>
        </Reveal>
      )
    case 'stats':
      return (
        <Reveal>
          <ul className="mini-stats">
            {b.items.map((s) => (
              <li key={s.label}>
                <div className="num"><CountUp {...s} /></div>
                <div className="lbl">{s.label}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      )
    case 'tools':
      return (
        <Reveal>
          <p className="list-title">Tools</p>
          <ul className="tags">{b.items.map((t) => <li className="tag" key={t}>{t}</li>)}</ul>
        </Reveal>
      )
    case 'gallery':
      return (
        <Reveal className="gallery-block">
          <p className="list-title">Seasonal campaigns</p>
          <Gallery inline items={gallery} label="Seasonal campaign gallery" />
        </Reveal>
      )
    default:
      return null
  }
}

export default function Case() {
  const { slug } = useParams()
  const index = cases.findIndex((c) => c.slug === slug)
  const c = cases[index]
  const [active, setActive] = useState(c?.sections[0].id)

  // Sticky sub-nav highlights the section currently being read.
  useEffect(() => {
    if (!c) return
    setActive(c.sections[0].id)
    const onScroll = () => {
      let cur = c.sections[0].id
      for (const s of c.sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = s.id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [c])

  if (!c) {
    return (
      <div className="wrap section">
        <h1 className="display h2">Case study not found</h1>
        <p style={{ marginTop: 24 }}><Link className="btn solid" to="/">Back home</Link></p>
      </div>
    )
  }
  const next = cases[(index + 1) % cases.length]

  return (
    <>
      <article>
        <header className="case-hero wrap">
          <Link to="/" className="back">← All work</Link>
          <p className="eyebrow">{c.kind}</p>
          <SplitHeading as="h1" immediate className="display case-title" text={c.title} />
          <p className="lead" style={{ marginTop: 24 }}>{c.summary}</p>
          <dl className="case-facts">
            <div><dt>Role</dt><dd>{c.role}</dd></div>
            {c.period && <div><dt>Timeframe</dt><dd>{c.period}</dd></div>}
            <div><dt>Setting</dt><dd>{c.setting}</dd></div>
          </dl>
        </header>

        <div className="wrap photo-band">
          <ExpandFrame tone={c.tone} image={c.image} seed={index + 5} alt="" label="Photo placeholder · add an image in data.js" />
        </div>

        <div className="wrap section case-layout" style={{ paddingTop: 'clamp(32px, 5vw, 64px)' }}>
          <nav className="case-nav" aria-label="On this page">
            <p className="eyebrow">On this page</p>
            <ol>
              {c.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={active === s.id ? 'active' : ''}
                    aria-current={active === s.id ? 'true' : undefined}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="case-body">
            {c.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <SplitHeading as="h2" text={s.title} />
                <div className="blocks">
                  {s.blocks.map((b, i) => <Block key={i} b={b} />)}
                </div>
              </section>
            ))}
          </div>
        </div>

        <Link to={`/work/${next.slug}`} className="next wrap">
          <p className="eyebrow">Next case study</p>
          <p className="display">{next.short} →</p>
        </Link>
      </article>
      <Contact />
    </>
  )
}
