import { useEffect, useRef } from 'react'
import { CornerDownLeft } from 'lucide-react'
import { workstation } from '../config'

interface TerminalInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onHistoryStep: (direction: 'previous' | 'next') => void
  onComplete: () => void
  onClear: () => void
  /** Rotating hint shown under the prompt on wide screens. */
  tip: string
}

/**
 * The prompt line.
 *
 * Keyboard contract:
 *   Enter      run
 *   ↑ / ↓      walk the session history
 *   Tab        complete the command or its first argument (never moves focus)
 *   Ctrl+L     clear
 *   Ctrl+C     cancel the current line
 *
 * A real `<input>` is used deliberately: mobile keyboards, IME composition,
 * dictation and screen readers all work for free, and a fake contenteditable
 * prompt would break every one of them. The blinking block cursor is CSS on a
 * sibling element that only shows while the field is focused and empty.
 */
export function TerminalInput({
  value,
  onChange,
  onSubmit,
  onHistoryStep,
  onComplete,
  onClear,
  tip,
}: TerminalInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Keep focus in the terminal: clicking anywhere in the output area, or
  // pressing a shortcut, should not leave the visitor unable to type.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isInteractive =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable === true

      if (event.key === 'Escape' && isInteractive) {
        ;(target as HTMLInputElement).blur()
        return
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') {
        event.preventDefault()
        onClear()
        inputRef.current?.focus()
        return
      }

      // Anything typed outside a control goes to the prompt.
      if (!isInteractive && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClear])

  return (
    <form
      className="shrink-0 border-t border-ws-500 bg-ws-850 px-3 py-2.5 sm:px-5"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <div className="flex items-center gap-1.5 text-[13px] sm:text-sm">
        <label htmlFor="terminal-input" className="flex shrink-0 items-center gap-1.5 font-mono">
          <span className="text-term-green">{workstation.user}@{workstation.host}</span>
          <span className="text-ws-500">:</span>
          <span className="hidden text-term-blue sm:inline">{workstation.path}</span>
          <span className="text-ws-500">$</span>
          <span className="sr-only">Terminal command prompt</span>
        </label>

        <div className="relative flex min-w-0 flex-1 items-center">
          <input
            id="terminal-input"
            ref={inputRef}
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                onSubmit()
                return
              }

              if (event.key === 'ArrowUp') {
                event.preventDefault()
                onHistoryStep('previous')
                return
              }

              if (event.key === 'ArrowDown') {
                event.preventDefault()
                onHistoryStep('next')
                return
              }

              if (event.key === 'Tab') {
                // Never let Tab move focus — it completes instead.
                event.preventDefault()
                onComplete()
                return
              }

              if (event.key === 'c' && event.ctrlKey) {
                event.preventDefault()
                onChange('')
                return
              }

              if (event.key === 'l' && event.ctrlKey) {
                event.preventDefault()
                onClear()
              }
            }}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            maxLength={400}
            aria-label="Terminal command input"
            aria-describedby="terminal-tip"
            className="peer my-1 w-full min-w-0 bg-transparent py-2 font-mono text-[13px] text-ws-100 caret-term-blue outline-none sm:text-sm"
          />
          <span
            aria-hidden="true"
            className={`animate-caret pointer-events-none -mb-0.5 ml-0.5 inline-block h-4 w-[7px] shrink-0 bg-term-green ${
              value ? 'hidden' : 'opacity-0 peer-focus:opacity-100'
            }`}
          />
        </div>

        <button type="submit" className="btn-icon size-7 shrink-0" aria-label="Run command" title="Run command (Enter)">
          <CornerDownLeft className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <p id="terminal-tip" className="mt-1 truncate pl-1 font-mono text-[11px] text-ws-500">
        {tip}
      </p>
    </form>
  )
}
