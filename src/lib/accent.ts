export type Accent = 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'

/** Raw hex values, kept in one place so glows and tints stay consistent. */
const ACCENT_HEX: Record<Accent, string> = {
  cyan: '#22d3ee',
  emerald: '#34d399',
  violet: '#a78bfa',
  amber: '#fbbf24',
  rose: '#fb7185',
  sky: '#38bdf8',
}

export function accentHex(accent: Accent): string {
  return ACCENT_HEX[accent]
}

/**
 * Builds inline accent styles. Tailwind opacity modifiers do not apply to custom
 * utility classes, so tints are produced with `color-mix` instead.
 */
export function accentStyle(
  accent: Accent,
  options: { border?: number; background?: number; text?: number; glow?: number } = {},
): React.CSSProperties {
  const { border = 30, background = 7, text = 100, glow = 0 } = options
  const hex = ACCENT_HEX[accent]

  const style: React.CSSProperties = {
    color: `color-mix(in oklab, ${hex} ${text}%, var(--color-mist-100))`,
  }

  if (border > 0) {
    style.borderColor = `color-mix(in oklab, ${hex} ${border}%, transparent)`
  }
  if (background > 0) {
    style.backgroundColor = `color-mix(in oklab, ${hex} ${background}%, transparent)`
  }
  if (glow > 0) {
    style.boxShadow = `0 10px 40px -18px color-mix(in oklab, ${hex} ${glow}%, transparent)`
  }

  return style
}
