import { motion, useReducedMotion } from 'motion/react'

export default function PageTransition({ children }) {
  const reduce = useReducedMotion()
  return (
    <motion.main
      id="main"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
