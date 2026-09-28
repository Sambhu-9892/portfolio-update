import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** Thin reading-progress bar pinned under the navbar. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })
  const reduceMotion = useReducedMotion()

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-16 z-50 h-px origin-left bg-linear-to-r from-accent via-sky-glow to-violet-glow"
    />
  )
}
