import type { OutputLine, OutputToken, Tone } from '../data/types'

/**
 * ============================================================================
 *  Output builders
 * ============================================================================
 *
 *  Command implementations describe *what* they want printed, never how it
 *  looks. These helpers turn that description into tone-tagged tokens which
 *  `TerminalOutput` renders — and into plain text for screen readers and the
 *  "copy transcript" button.
 *
 *  Anything a command wants coloured becomes a token; everything else stays
 *  one flat string, so the markup in the terminal body stays trivial.
 */

/** One coloured run of text. */
export function t(text: string, tone?: Tone, strong?: boolean): OutputToken {
  return tone || strong ? { text, tone, strong } : { text }
}

/** A blank spacer line. */
export function blank(): OutputLine {
  return { tokens: [], blank: true }
}

/**
 * A line built from strings and tokens. Falsy entries are dropped so callers
 * can write `line(cond ? t('a', 'green') : null)`.
 */
export function line(...parts: (string | OutputToken | false | null | undefined)[]): OutputLine {
  const tokens: OutputToken[] = []

  for (const part of parts) {
    if (!part) continue
    if (typeof part === 'string') {
      if (part.length > 0) tokens.push({ text: part })
    } else {
      tokens.push(part)
    }
  }

  return { tokens }
}

/**
 * Preformatted block — ASCII art and files are printed exactly as written.
 * Trailing whitespace is trimmed (it survives copy/paste otherwise) and tabs
 * are expanded, because the art is authored with spaces.
 */
export function block(rawLines: string | string[], tone?: Tone): OutputLine[] {
  const source = Array.isArray(rawLines) ? rawLines : rawLines.split('\n')
  return source.map((raw) => ({ tokens: [{ text: raw.replace(/\t/g, '  ').trimEnd(), tone }] }))
}

/**
 * ASCII art block. Flagged so the terminal can fall back to a narrower version
 * of the same drawing instead of letting it overflow.
 */
export function art(rows: string | string[], tone?: Tone): OutputLine[] {
  return block(rows, tone).map((row) => ({ ...row, art: true }))
}

/** Section heading inside command output. */
export function heading(text: string, tone: Tone = 'blue'): OutputLine {
  return line(t(text.toUpperCase(), tone, true))
}

/** Bulleted line with a fixed two-space indent. */
export function bullet(text: string, tone?: Tone, marker = '├─'): OutputLine {
  return line(t(marker, 'muted'), t(` ${text}`, tone))
}

/** Continuation of a bullet — aligns under its text. */
export function bulletNote(text: string, tone: Tone = 'muted'): OutputLine {
  return line(t('│  ', 'muted'), t(text, tone))
}

/** Width of the key column in `kv` output, in characters. */
const KEY_WIDTH = 16

/**
 * `key   value` row, the way `neofetch` and most CLIs align their output.
 * `dots: true` fills the gap with dots, like real `neofetch`.
 */
export function kv(
  key: string,
  value: string | OutputToken[],
  options: { tone?: Tone; dots?: boolean; keyTone?: Tone } = {},
): OutputLine {
  const { tone, dots = false, keyTone = 'cyan' } = options
  const valueTokens = typeof value === 'string' ? [t(value, tone)] : value
  const valueLength =
    typeof value === 'string' ? value.length : value.reduce((sum, token) => sum + token.text.length, 0)

  const gap = Math.max(KEY_WIDTH - key.length, 2)
  const filler = dots && valueLength > 0 ? '.'.repeat(Math.max(gap - 1, 1)) : ''

  return line(t(key.padEnd(key.length + 1), keyTone), filler, t(' '.repeat(Math.max(gap - filler.length, 1)), undefined), ...valueTokens)
}

/** Error message in the shell's usual format. */
export function errorLine(program: string, message: string): OutputLine {
  return line(t(`${program}: `, 'red'), t(message, 'red'))
}

/**
 * Two-column layout, used by `neofetch`: the ASCII logo on the left, info on
 * the right. The left column is padded to its widest line so the columns line
 * up in a monospace font.
 */
export function columns(left: string[], right: OutputLine[]): OutputLine[] {
  const width = Math.max(...left.map((row) => row.length), 0)

  const result: OutputLine[] = []

  left.forEach((row, index) => {
    const padding = ' '.repeat(Math.max(width - row.length + 2, 2))
    const info = right[index] ?? blank()
    result.push(line(t(row), t(padding, undefined), ...info.tokens))
  })

  // Anything longer than the logo keeps its own line.
  for (let index = left.length; index < right.length; index += 1) {
    const info = right[index]
    if (info.blank) continue
    result.push(line(t(' '.repeat(width + 2)), ...info.tokens))
  }

  return result
}

/** Flattens tokens back to text — used for `aria-label`, copy and tests. */
export function plainText(lines: OutputLine[]): string {
  return lines
    .map((row) => (row.blank ? '' : row.tokens.map((token) => token.text).join('')))
    .join('\n')
}
