import { useCallback, useSyncExternalStore } from 'react'

/**
 * Subscribes to a media query.
 *
 * `useSyncExternalStore` is the right tool here: the browser owns the value,
 * React just reads it, and there is no setState-during-render or
 * setState-inside-an-effect to fight with.
 *
 * Used for the layout switches CSS cannot express — mainly "is the sidebar
 * visible", because the rail is a separate DOM subtree rather than a reflow.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query])

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

/** Matches the layout breakpoints used by the desktop shell. */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')
export const useIsTablet = () => useMediaQuery('(min-width: 640px)')
