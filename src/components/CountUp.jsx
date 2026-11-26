import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Animated number that counts up once when it enters the viewport.
// Screen readers get the final value immediately.
export default function CountUp({ value, prefix = '', suffix = '', display }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [n, setN] = useState(reduce ? value : 0)

  useEffect(() => {
    if (display !== undefined || !inView) return
    if (reduce) { setN(value); return }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, reduce, display])

  if (display !== undefined) return <span>{display}</span>
  const final = `${prefix}${value.toLocaleString('en-US')}${suffix}`
  return (
    <span ref={ref}>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true">{prefix}{n.toLocaleString('en-US')}{suffix}</span>
    </span>
  )
}
