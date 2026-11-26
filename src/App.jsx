import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import { ScrollTrigger } from './gsapSetup.js'
import Nav from './components/Nav.jsx'
import PageTransition from './components/PageTransition.jsx'
import Home from './pages/Home.jsx'
import Case from './pages/Case.jsx'

function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="display h2">Page not found</h1>
      <p className="lead" style={{ marginTop: 16 }}>That page doesn’t exist.</p>
      <p style={{ marginTop: 24 }}><Link className="btn solid" to="/">Back home</Link></p>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/work/:slug" element={<PageTransition><Case /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
