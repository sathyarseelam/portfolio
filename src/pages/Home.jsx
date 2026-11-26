import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Reveal, SplitHeading } from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import Art from '../components/Art.jsx'
import ExpandFrame from '../components/ExpandFrame.jsx'
import Contact from '../components/Contact.jsx'
import { profile, metrics, interests, perspectives, cases, moreProjects, experience } from '../data.js'

const ease = [0.22, 1, 0.36, 1]

function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 800], [0, -90])
  const y2 = useTransform(scrollY, [0, 800], [0, -40])
  const y3 = useTransform(scrollY, [0, 800], [0, 60])
  const shape = (delay) => ({
    initial: reduce ? false : { opacity: 0, scale: 0.7 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 1.1, ease, delay },
  })
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  })

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shapes" aria-hidden="true">
        <motion.div className="shape a" style={reduce ? undefined : { y: y1 }} {...shape(0.25)} />
        <motion.div className="shape b" style={reduce ? undefined : { y: y2 }} {...shape(0.4)} />
        <motion.div className="shape c" style={reduce ? undefined : { y: y3 }} {...shape(0.55)} />
      </div>
      <div className="wrap">
        <motion.p className="eyebrow" {...fade(0.05)}>{profile.eyebrow}</motion.p>
        <SplitHeading as="h1" immediate delay={0.15} className="display" text={profile.headline} />
        <div className="hero-sub">
          <motion.p className="lead" {...fade(0.7)}>{profile.intro}</motion.p>
          <motion.div className="hero-cta" {...fade(0.85)}>
            <a className="btn solid" href="/#work" onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }}>See my work</a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>Get in touch</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Metrics() {
  return (
    <section className="metrics" aria-label="Highlights">
      <div className="wrap">
        <ul>
          {metrics.map((m) => (
            <li className="metric" key={m.label}>
              <div className="num"><CountUp {...m} /></div>
              <div className="lbl">{m.label}</div>
              <div className="note">{m.note}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section id="approach" className="section">
      <div className="wrap split">
        <div className="sticky">
          <Reveal as="p" className="eyebrow">Approach</Reveal>
          <SplitHeading as="h2" className="display h2" text="Three perspectives, one way of working." />
          <Reveal as="p" className="lead">
            Operating, building, and engineering are usually treated as separate careers. I try to use all three at once.
          </Reveal>
          <Reveal>
            <ul className="chips" aria-label="Interests">
              {interests.map((i) => <li key={i} className="tag">{i}</li>)}
            </ul>
          </Reveal>
        </div>
        <div className="focus-list">
          {perspectives.map((p, i) => (
            <Reveal key={p.title} className="focus-item">
              <div className="focus-art"><Art tone={p.tone} seed={i + 11} label="Decorative artwork" /></div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Selected work</Reveal>
        <SplitHeading as="h2" className="display h2" text="Case studies" />
        <Reveal as="p" className="lead" >
          Four stories about growing a business, shipping a product, running programs, and leading a team.
        </Reveal>
        <ul className="stack" style={{ marginTop: 'clamp(32px, 5vw, 64px)' }}>
          {cases.map((c, i) => (
            <li className="stack-item" style={{ '--i': i }} key={c.slug}>
              <Link to={`/work/${c.slug}`} className="card" aria-label={`${c.short}: ${c.title}`}>
                <div className="card-media">
                  <Art tone={c.tone} image={c.image} seed={i + 1} alt="" label="Image placeholder" />
                </div>
                <div className="card-body">
                  <div>
                    <div className="card-meta"><span>{c.kind}</span><span>{c.period || c.setting.split(',')[0]}</span></div>
                    <h3>{c.short}</h3>
                    <p className="blurb">{c.blurb}</p>
                    <ul className="tags">{c.tags.map((t) => <li className="tag" key={t}>{t}</li>)}</ul>
                  </div>
                  <span className="more">Read the case study <span className="arrow" aria-hidden="true">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function More() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal as="p" className="eyebrow">More projects</Reveal>
        <ul className="more-grid">
          {moreProjects.map((p) => (
            <Reveal as="li" key={p.title} className="mini-card">
              <p className="eyebrow">{p.meta}</p>
              <h3>{p.title}</h3>
              {p.badge && <p className="badge">{p.badge}</p>}
              <p className="body">{p.body}</p>
              <ul className="tags">{p.stack.map((t) => <li className="tag" key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Experience</Reveal>
        <SplitHeading as="h2" className="display h2" text="Where I’ve worked" />
        <ul style={{ marginTop: 'clamp(32px, 5vw, 64px)' }}>
          {experience.map((e) => {
            const inner = (
              <>
                <h3>{e.org}</h3>
                <div>
                  <p className="role">{e.role}</p>
                  <p className="detail">{e.detail}</p>
                </div>
                <p className="period">{e.period}</p>
              </>
            )
            return (
              <Reveal as="li" key={e.org} y={16}>
                {e.slug
                  ? <Link className="exp-row linked" to={`/work/${e.slug}`}>{inner}</Link>
                  : <div className="exp-row">{inner}</div>}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  const { state } = useLocation()

  // Arriving from another page via the nav (e.g. "Work"): jump to that section.
  useEffect(() => {
    if (!state?.scrollTo) return
    const t = setTimeout(() => document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: 'auto' }), 80)
    return () => clearTimeout(t)
  }, [state])

  return (
    <>
      <Hero />
      <Metrics />
      <Work />
      <section className="photo-band wrap" aria-label="Photograph">
        <ExpandFrame tone="clay" seed={21} alt="" label="Photo placeholder · add a photo in data.js" />
      </section>
      <Approach />
      <More />
      <Experience />
      <Contact />
    </>
  )
}
