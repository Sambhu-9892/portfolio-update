import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { CornerDownLeft } from 'lucide-react'

export interface TerminalLine {
  /** Command typed before the prompt, e.g. "whoami". */
  command?: string
  /** Output text. */
  output?: string
  /** Optional comment shown dimmed at the end of the line. */
  comment?: string
}

interface TerminalProps {
  lines: TerminalLine[]
  title?: string
  className?: string
  /** Typing speed in ms per character. */
  speed?: number
}

/**
 * Decorative, non-interactive terminal. It only *looks* like a shell — no
 * commands are executed and nothing is read from the user's machine.
 *
 * Types each line in sequence, then repeats after a pause. Honours
 * `prefers-reduced-motion` by rendering the finished state immediately.
 */
export function Terminal({ lines, title = 'visitor@portfolio: ~', className = '', speed = 42 }: TerminalProps) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState({ line: 0, typed: 0 })
  const timerRef = useRef<number | undefined>(undefined)

  // With reduced motion the finished state is derived, never animated to.
  const visibleLines = reduceMotion ? lines.length : progress.line
  const typed = reduceMotion ? Infinity : progress.typed

  const current = useMemo(() => lines[visibleLines] ?? null, [lines, visibleLines])
  const currentCommand = current?.command ?? ''

  useEffect(() => {
    if (reduceMotion) return

    // Wait for a new line to appear before typing it.
    if (!current) {
      const pause = window.setTimeout(() => setProgress({ line: 0, typed: 0 }), 2800)
      return () => window.clearTimeout(pause)
    }

    if (typed <= currentCommand.length) {
      timerRef.current = window.setTimeout(
        () => setProgress((value) => ({ ...value, typed: value.typed + 1 })),
        speed,
      )
    } else {
      // Command finished — reveal the output.
      timerRef.current = window.setTimeout(
        () => setProgress((value) => ({ ...value, line: Math.min(value.line + 1, lines.length) })),
        340,
      )
    }

    return () => window.clearTimeout(timerRef.current)
  }, [current, currentCommand, lines.length, reduceMotion, speed, typed])

  return (
    <div
      className={`surface overflow-hidden shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] ${className}`}
      role="img"
      aria-label={`Terminal showing: ${lines.map((line) => [line.command, line.output].filter(Boolean).join(' ')).join('; ')}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-ink-700 bg-ink-800/80 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-rose-400/70" />
          <span className="size-2.5 rounded-full bg-amber-400/70" />
          <span className="size-2.5 rounded-full bg-emerald-400/70" />
        </span>
        <p className="ml-1 truncate font-mono text-[11px] text-mist-400">{title}</p>
        <span className="ml-auto rounded border border-ink-600 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-mist-400">
          visual only
        </span>
      </div>

      {/* Output */}
      <div className="space-y-1 p-4 font-mono text-[13px] leading-relaxed sm:p-5 sm:text-sm">
        {lines.slice(0, visibleLines).map((line, index) => (
          <div key={`${line.command ?? 'line'}-${index}`}>
            {line.command ? (
              <p className="text-mist-100">
                <span className="text-accent">$</span> <span className="text-accent-soft">{line.command}</span>
              </p>
            ) : null}
            {line.output ? (
              <p className="pl-4 text-mist-300">
                {line.output}
                {line.comment ? <span className="text-mist-400"> {line.comment}</span> : null}
              </p>
            ) : null}
          </div>
        ))}

        {/* Currently typing line */}
        {current ? (
          <div aria-hidden="true">
            {current.command ? (
              <p className="text-mist-100">
                <span className="text-accent">$</span>{' '}
                <span className="text-accent-soft">
                  {currentCommand.slice(0, Math.max(typed, 0))}
                  <span className="animate-blink -mb-0.5 inline-block h-4 w-2 bg-accent align-middle" />
                </span>
              </p>
            ) : null}
            {current.output && typed > currentCommand.length ? (
              <p className="pl-4 text-mist-300">{current.output}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Footer hint */}
      <div className="flex items-center gap-2 border-t border-ink-700/70 bg-ink-900/60 px-4 py-2 font-mono text-[11px] text-mist-400 sm:px-5">
        <CornerDownLeft className="size-3" aria-hidden="true" />
        <span>nothing here actually executes — it’s a static page</span>
      </div>
    </div>
  )
}
