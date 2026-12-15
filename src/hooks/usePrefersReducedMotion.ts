import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const list = window.matchMedia(QUERY)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/**
 * `prefers-reduced-motion: reduce`.
 *
 * The stylesheet already neutralises every animation; this hook exists for the
 * cases where motion is *state* rather than decoration — the boot sequence
 * staggers its lines in CSS, but the terminal must not animate the first paint
 * at all when the visitor has asked for less movement.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
