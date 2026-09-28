import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md'

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent/15 text-accent-soft border border-accent/40 hover:bg-accent/25 hover:border-accent/70 hover:shadow-[0_0_24px_-8px_var(--color-accent)]',
  secondary:
    'bg-ink-800/80 text-mist-100 border border-ink-600 hover:bg-ink-700 hover:border-ink-500',
  ghost: 'text-mist-300 hover:text-mist-50 hover:bg-ink-800/60',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

interface LinkButtonProps {
  href: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  external?: boolean
  download?: boolean
  'aria-label'?: string
  title?: string
}

/** Anchor styled like <Button>. External links open safely in a new tab. */
export function LinkButton({
  href,
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  external = false,
  download = false,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      href={href}
      {...(download ? { download: true } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
