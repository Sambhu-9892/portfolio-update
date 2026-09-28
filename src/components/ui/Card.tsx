import type { ReactNode } from 'react'
import { accentStyle, type Accent } from '../../lib/accent'

interface TagProps {
  children: ReactNode
  accent?: Accent
  className?: string
}

/** Small technology / metadata pill. */
export function Tag({ children, accent, className = '' }: TagProps) {
  return (
    <span
      style={accent ? accentStyle(accent, { border: 28, background: 8, text: 85 }) : undefined}
      className={`inline-flex items-center gap-1.5 rounded-md border border-ink-600 bg-ink-800/70 px-2 py-0.5 font-mono text-[11px] leading-5 text-mist-300 ${className}`}
    >
      {children}
    </span>
  )
}

interface CardProps {
  children: ReactNode
  className?: string
  accent?: Accent
  /** Adds hover lift + border highlight. */
  interactive?: boolean
}

/** Base card surface used across the site. */
export function Card({ children, className = '', accent, interactive = false }: CardProps) {
  return (
    <div
      style={accent ? accentStyle(accent, { border: 18, background: 0 }) : undefined}
      className={`surface ${interactive ? 'surface-hover group' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
