import { useCallback, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { bannerCompact } from '../data/terminal'
import { useAsciiColumns } from '../hooks/useAsciiColumns'
import type { TerminalEntryView } from '../hooks/useTerminal'
import { complete } from '../utils/commandParser'
import { plainText } from '../utils/output'
import { TerminalHeader } from './TerminalHeader'
import { TerminalInput } from './TerminalInput'
import { usePromptTip } from '../hooks/usePromptTip'
import { TerminalOutput } from './TerminalOutput'

interface TerminalProps {
  entries: TerminalEntryView[]
  onRun: (input: string) => void
  /** Wipes the output — `clear`, Ctrl+L, the red window button. */
  onClear: () => void
  /** Brings the welcome screen back. */
  onRestart: () => void
  onHistoryStep: (direction: 'previous' | 'next', current: string) => string | null
  onNotice: (text: string) => void
  animate: boolean
  onToggleSidebar?: () => void
}

/**
 * The terminal window: chrome, scrollback, prompt.
 *
 * All state here is ephemeral (the input value, the "copied" flash). The
 * session itself lives in `useTerminal`, which the dock also talks to.
 */
export function Terminal({
  entries,
  onRun,
  onClear,
  onRestart,
  onHistoryStep,
  onNotice,
  animate,
  onToggleSidebar,
}: TerminalProps) {
  const [value, setValue] = useState('')
  const [copied, setCopied] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const columns = useAsciiColumns(scrollRef)
  const tip = usePromptTip()

  const submit = useCallback(() => {
    const command = value
    setValue('')
    onRun(command)
  }, [onRun, value])

  const handleHistoryStep = useCallback(
    (direction: 'previous' | 'next') => {
      const next = onHistoryStep(direction, value)
      if (next !== null) setValue(next)
    },
    [onHistoryStep, value],
  )

  /**
   * Tab completion. A single match is inserted silently; several matches print
   * the candidate list above the prompt, which is what a real shell does.
   */
  const handleComplete = useCallback(() => {
    const result = complete(value)

    if (!result) return

    if (result.candidates.length === 1) {
      setValue(result.value)
      return
    }

    if (result.value !== value) {
      setValue(result.value)
      return
    }

    onNotice(result.candidates.join('    '))
  }, [onNotice, value])

  /** Copies the transcript as plain text, including the prompt lines. */
  const copyTranscript = useCallback(async () => {
    const text = entries
      .map((entry) => {
        const prompt = entry.command ? `$ ${entry.command}\n` : ''
        return `${prompt}${plainText(entry.lines)}`
      })
      .join('\n\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      onNotice('clipboard is unavailable in this browser.')
    }
  }, [entries, onNotice])

  return (
    <section className="window min-h-0 flex-1" aria-label="Interactive terminal">
      <TerminalHeader
        onClear={onClear}
        onCopy={copyTranscript}
        copied={copied}
        onToggleSidebar={onToggleSidebar}
      />

      <TerminalOutput
        entries={entries}
        animate={animate}
        columns={columns}
        compactArt={bannerCompact}
        scrollRef={scrollRef}
      />

      <TerminalInput
        value={value}
        onChange={setValue}
        onSubmit={submit}
        onHistoryStep={handleHistoryStep}
        onComplete={handleComplete}
        onClear={onClear}
        tip={tip}
      />

      {entries.length === 0 ? (
        <button
          type="button"
          onClick={onRestart}
          className="absolute inset-x-0 top-1/2 mx-auto flex w-fit -translate-y-1/2 items-center gap-2 rounded-full border border-ws-500 bg-ws-700 px-4 py-2 font-mono text-xs text-ws-300 transition-colors hover:border-ws-400 hover:text-ws-100"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Terminal cleared — restart the session
        </button>
      ) : null}
    </section>
  )
}
