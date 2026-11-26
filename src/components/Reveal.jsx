import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

// Fade + rise when scrolled into view. Static when reduced motion is on.
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Progressive typography reveal: words slide up out of a mask.
// The heading itself is observed (not the masked words, which sit clipped
// out of view and would never register as visible).
export function SplitHeading({ text, as = 'h2', className = '', immediate = false, delay = 0 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const show = immediate || inView
  const Tag = as
  const words = text.split(' ')

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word-mask" aria-hidden="true">
            <motion.span
              className="word"
              initial={reduce ? false : { y: '112%' }}
              animate={{ y: show || reduce ? 0 : '112%' }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease, delay: delay + i * 0.055 }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
