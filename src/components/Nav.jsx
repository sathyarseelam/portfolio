import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { profile } from '../data.js'

const items = [
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach', hideSm: true },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (pathname !== '/') return setActive('')
      let current = ''
      for (const it of items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= 160) current = it.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const go = (e, id) => {
    e.preventDefault()
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <Link to="/" className="brand" aria-label={`${profile.name}, home`}>{profile.name}</Link>
        <nav aria-label="Primary">
          <ul>
            {items.map((it) => (
              <li key={it.id} className={it.hideSm ? 'hide-sm' : undefined}>
                <a
                  className={`link ${active === it.id ? 'active' : ''}`}
                  href={`/#${it.id}`}
                  onClick={(e) => go(e, it.id)}
                  aria-current={active === it.id ? 'true' : undefined}
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <motion.div className="progress" style={{ scaleX: reduce ? scrollYProgress : smooth }} aria-hidden="true" />
    </header>
  )
}
