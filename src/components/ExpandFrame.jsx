import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../gsapSetup.js'
import Art from './Art.jsx'

// Photograph that (1) expands from an inset frame to full width as it scrolls
// into view and (2) drifts subtly inside the frame (parallax). GSAP ScrollTrigger.
// Skipped entirely when the user prefers reduced motion.
export default function ExpandFrame({ className = '', ...artProps }) {
  const frame = useRef(null)
  const inner = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        frame.current,
        { clipPath: 'inset(9% 7% 9% 7% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top 92%', end: 'top 38%', scrub: true },
        }
      )
      gsap.fromTo(
        inner.current,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={frame} className={`expand-frame ${className}`}>
      <div ref={inner} className="parallax-inner">
        <Art {...artProps} />
      </div>
    </div>
  )
}
