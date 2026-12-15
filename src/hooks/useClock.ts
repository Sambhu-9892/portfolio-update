import { useEffect, useState } from 'react'
import { formatClock } from '../utils/datetime'

/**
 * Nepal-local clock for the top bar.
 *
 * Ticks once a second, aligned to the start of the current second so the
 * seconds digit flips when the clock actually changes instead of drifting.
 *
 * @param running Pass `false` to freeze the clock.
 */
export function useClock(running = true): string {
  const [now, setNow] = useState(() => formatClock(new Date()))

  useEffect(() => {
    if (!running) return

    const intervals: number[] = []
    const tick = () => setNow(formatClock(new Date()))
    const msToNextSecond = 1000 - (Date.now() % 1000)

    const startTimer = window.setTimeout(() => {
      tick()
      intervals.push(window.setInterval(tick, 1000))
    }, msToNextSecond)

    return () => {
      window.clearTimeout(startTimer)
      for (const interval of intervals) window.clearInterval(interval)
    }
  }, [running])

  return now
}
