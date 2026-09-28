import type { ReactNode } from 'react'

type Accent = 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'

interface SectionHeaderProps {
  /** Small monospace label above the title, e.g. "02 / Experience". */
  eyebrow: string
  title: string
  description?: ReactNode
  accent?: Accent
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  accent = 'cyan',
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      <p className={`eyebrow accent-${accent}`}>
        <span className="text-accent-color">//</span> {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl">{title}</h2>
      {description ? (
        <p className="text-sm leading-relaxed text-mist-300 sm:text-base">{description}</p>
      ) : null}
    </div>
  )
}

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  /** Adds a top divider line. */
  divider?: boolean
}

export function Section({ id, children, className = '', divider = true }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`section ${divider ? 'border-t border-ink-700/70' : ''} ${className}`}
    >
      <div className="container-page">{children}</div>
    </section>
  )
}
