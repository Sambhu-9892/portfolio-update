import { useCallback, useRef, useState } from 'react'

/**
 * Shell-style command history.
 *
 * - Consecutive duplicates are collapsed, the way bash's HISTCONTROL does.
 * - `↑` walks backwards through previous commands, `↓` forwards again.
 * - Walking past the newest entry restores whatever was half-typed, so a
 *   visitor can explore history without losing their draft.
 * - The draft itself is restored when history is cleared or a new line runs.
 */
export function useCommandHistory(limit = 200) {
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState<number | null>(null)
  const draftRef = useRef('')

  /** Remembers the in-progress line the first time history is walked. */
  const rememberDraft = useCallback((value: string) => {
    draftRef.current = value
  }, [])

  const push = useCallback(
    (command: string) => {
      const trimmed = command.trim()
      if (trimmed === '') return

      setHistory((previous) => {
        const next =
          previous.length > 0 && previous[previous.length - 1] === trimmed
            ? previous
            : [...previous, trimmed].slice(-limit)
        return next
      })

      setCursor(null)
      draftRef.current = ''
    },
    [limit],
  )

  /** Previous command, or `null` when already at the oldest entry. */
  const previous = useCallback(
    (current: string): string | null => {
      if (history.length === 0) return null

      const nextIndex = cursor === null ? history.length - 1 : Math.max(cursor - 1, 0)
      if (cursor !== null && cursor === 0) return null

      if (cursor === null) rememberDraft(current)
      setCursor(nextIndex)
      return history[nextIndex]
    },
    [cursor, history, rememberDraft],
  )

  /** Next command, or the remembered draft once past the newest entry. */
  const next = useCallback((): string | null => {
    if (cursor === null) return null

    if (cursor >= history.length - 1) {
      setCursor(null)
      return draftRef.current
    }

    const nextIndex = cursor + 1
    setCursor(nextIndex)
    return history[nextIndex]
  }, [cursor, history])

  /** `history` output is numbered from 1, oldest first. */
  const list = useCallback((): string[] => history, [history])

  const clear = useCallback(() => {
    setHistory([])
    setCursor(null)
    draftRef.current = ''
  }, [])

  return { history, list, push, previous, next, clear, atNewest: cursor === null }
}
