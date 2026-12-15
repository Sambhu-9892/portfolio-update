import { useEffect, useRef } from 'react'
import { workstation } from '../config'
import type { OutputLine, Tone } from '../data/types'
import type { TerminalEntryView } from '../hooks/useTerminal'
import { plainText } from '../utils/output'

/** Tailwind class per tone. A lookup keeps the renderer a single map. */
const toneClass: Record<Tone, string> = {
  default: 'text-ws-100',
  muted: 'text-ws-400',
  blue: 'text-term-blue',
  green: 'text-term-green',
  yellow: 'text-term-yellow',
  red: 'text-term-red',
  cyan: 'text-term-cyan',
  violet: 'text-term-violet',
}

/** Below this many columns the wide banner cannot fit. */
const WIDE_BANNER_COLUMNS = 42

interface TerminalOutputProps {
  entries: TerminalEntryView[]
  /** Staggers the boot screen; disabled when the visitor prefers less motion. */
  animate: boolean
  /** Columns available in the terminal body — decides banner size. */
  columns: number
  /** Narrow replacement for the `art` block, used on small screens. */
  compactArt: string[]
  scrollRef: React.RefObject<HTMLDivElement | null>
}

/**
 * The scrollback.
 *
 * - `role="log"` with `aria-live="polite"` announces new output without
 *   interrupting whatever is being read.
 * - Every entry carries a visually hidden plain-text summary, because reading a
 *   few hundred coloured spans aloud is miserable.
 * - Lines are preformatted (`whitespace: pre-wrap`) so ASCII art keeps its
 *   shape, but still wrap on very narrow screens rather than overflow.
 * - Autoscrolls to the newest output — unless the visitor has scrolled up to
 *   read something, in which case it leaves them alone.
 */
export function TerminalOutput({ entries, animate, columns, compactArt, scrollRef }: TerminalOutputProps) {
  const pinnedRef = useRef(true)

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    const onScroll = () => {
      const distance = element.scrollHeight - element.scrollTop - element.clientHeight
      pinnedRef.current = distance < 48
    }

    element.addEventListener('scroll', onScroll, { passive: true })
    return () => element.removeEventListener('scroll', onScroll)
  }, [scrollRef])

  useEffect(() => {
    const element = scrollRef.current
    if (element && pinnedRef.current) {
      element.scrollTop = element.scrollHeight
    }
  }, [entries, scrollRef])

  const useCompactArt = columns < WIDE_BANNER_COLUMNS

  return (
    <div
      ref={scrollRef}
      className="terminal-scroll min-h-0 flex-1 cursor-default overflow-y-auto overscroll-contain px-3 py-3 sm:px-5 sm:py-4"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label="Terminal output"
      tabIndex={0}
    >
      {entries.map((entry, entryIndex) => (
        <div key={entry.id} className="mb-1">
          {entry.command ? (
            <p className="flex flex-wrap gap-x-1.5">
              <span className="text-term-green" aria-hidden="true">
                {workstation.user}@{workstation.host}
              </span>
              <span className="text-ws-500" aria-hidden="true">
                :
              </span>
              <span className="text-term-blue" aria-hidden="true">
                {workstation.path}
              </span>
              <span className="text-ws-500" aria-hidden="true">
                $
              </span>
              <span className="break-all">{entry.command}</span>
            </p>
          ) : null}

          {entry.lines.map((row, rowIndex) => {
            const isBootArt = row.art && useCompactArt && compactArt[rowIndex]
            const rendered: OutputLine = isBootArt
              ? { tokens: [{ text: compactArt[rowIndex].trimEnd(), tone: row.tokens[0]?.tone }] }
              : row

            return (
              <OutputRow
                key={rowIndex}
                row={rendered}
                delay={animate && entryIndex === 0 && rowIndex < 16 ? rowIndex * 35 : undefined}
              />
            )
          })}

          <span className="sr-only">
            {entry.command ? `Command ${entry.command}. ` : ''}
            {plainText(entry.lines).replace(/\s+/g, ' ').slice(0, 600)}
          </span>
        </div>
      ))}
    </div>
  )
}

function OutputRow({ row, delay }: { row: OutputLine; delay?: number }) {
  if (row.blank) return <div className="h-3" aria-hidden="true" />

  return (
    <p
      className={`whitespace-pre-wrap break-words leading-relaxed ${delay === undefined ? '' : 'boot-line'}`}
      style={delay === undefined ? undefined : { animationDelay: `${Math.min(delay, 500)}ms` }}
    >
      {row.tokens.map((token, index) => (
        <span
          key={index}
          className={`${toneClass[token.tone ?? 'default']} ${token.strong ? 'font-medium' : ''}`}
        >
          {token.text}
        </span>
      ))}
    </p>
  )
}
