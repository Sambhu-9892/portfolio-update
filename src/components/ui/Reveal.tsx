import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  /** Seconds of delay before the element appears. */
  delay?: number
  /** Distance in pixels the element travels from. */
  y?: number
  className?: string
  /** Set false to render without animation (e.g. for above-the-fold content). */
  enabled?: boolean
}

/**
 * Scroll-reveal wrapper. Falls back to a plain div when the visitor has
 * `prefers-reduced-motion: reduce` enabled, so nothing ever animates against
 * their preference.
 */
export function Reveal({ children, delay = 0, y = 18, className, enabled = true }: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (!enabled || reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
