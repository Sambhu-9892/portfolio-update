import { useCallback, useState } from 'react'
import type { OutputLine, PanelId, Tone } from '../data/types'
import type { ExecutionResult } from '../utils/terminalCommands'
import { bootResult, execute } from '../utils/terminalCommands'
import { useCommandHistory } from './useCommandHistory'

export interface TerminalEntryView {
  id: number
  /** The line as typed. Empty for boot output and system notices. */
  command: string
  lines: OutputLine[]
}

/**
 * ============================================================================
 *  Terminal state
 * ============================================================================
 *
 *  Owns the session: the entries on screen, the command history and which
 *  panel (if any) is open. Everything the terminal shows comes from here, and
 *  the dock calls the same `run` the keyboard does — so a button press and
 *  typing the command can never disagree.
 */
export function useTerminal() {
  const [entries, setEntries] = useState<TerminalEntryView[]>(() => [toEntry(bootResult())])
  const [activePanel, setActivePanel] = useState<PanelId | null>(null)
  const [focusedProject, setFocusedProject] = useState<string | undefined>(undefined)
  const [completion, setCompletion] = useState<string[]>([])

  const { history, push, previous, next, clear } = useCommandHistory()

  /** Applies a command result: append the entry, then honour its effects. */
  const commit = useCallback(
    (result: ExecutionResult) => {
      if (result.effect?.clear) {
        // `clear` wipes the visible session without touching the app.
        setEntries([])
        clear()
        setCompletion([])
        return
      }

      setEntries((current) => [...current, toEntry(result)])

      if (result.effect?.panel) {
        setActivePanel(result.effect.panel)
        setFocusedProject(result.effect.focusProject)
      }
    },
    [clear],
  )

  /**
   * Runs one input line. `echo` is false for the dock: pressing a button
   * produces the same output as typing the command, without a typed prompt
   * line appearing in the transcript.
   */
  const run = useCallback(
    (input: string, options: { echo?: boolean } = {}) => {
      const { echo = true } = options
      setCompletion([])
      push(input)

      const result = execute(input, { history })
      if (!result) return

      if (echo) {
        commit(result)
      } else {
        // Same command, same output, minus the prompt line.
        const entry = toEntry(result)
        setEntries((current) => [...current, { ...entry, command: '' }])
        if (result.effect?.clear) {
          setEntries([])
          clear()
          return
        }
        if (result.effect?.panel) {
          setActivePanel(result.effect.panel)
          setFocusedProject(result.effect.focusProject)
        }
      }
    },
    [clear, commit, history, push],
  )

  /** Wipes the screen (`clear`, Ctrl+L, the red window button). */
  const clearScreen = useCallback(() => {
    setEntries([])
    clear()
    setCompletion([])
  }, [clear])

  /** Brings the welcome screen back after a wipe. */
  const reset = useCallback(() => {
    setEntries([toEntry(bootResult())])
    clear()
    setCompletion([])
  }, [clear])

  /** Prints a notice without a command line — used for the Tab candidate list. */
  const printNotice = useCallback((text: string, tone: Tone = 'muted') => {
    setEntries((current) => [...current, { id: nextId(), command: '', lines: [{ tokens: [{ text, tone }] }] }])
  }, [])

  const closePanel = useCallback(() => setActivePanel(null), [])

  return {
    entries,
    activePanel,
    focusedProject,
    completion,
    setCompletion,
    run,
    reset,
    clearScreen,
    printNotice,
    closePanel,
    historyPrevious: previous,
    historyNext: next,
  }
}

let counter = 0

function nextId(): number {
  counter += 1
  return counter
}

function toEntry(result: ExecutionResult): TerminalEntryView {
  return { id: nextId(), command: result.input, lines: result.lines }
}
