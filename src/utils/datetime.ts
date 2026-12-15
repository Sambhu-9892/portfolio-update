import { workstation } from '../config'

/**
 * Nepal-local time helpers. `Intl` does the timezone maths, so no date library
 * and no DST edge cases to worry about — Nepal is UTC+05:45 with no DST.
 */

const timeZone = workstation.timezone

function formatter(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour12: false, ...options })
}

/** `14:05:09 NPT` — the top-bar clock. */
export function formatClock(date: Date): string {
  const parts = formatter({ hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''

  return `${get('hour')}:${get('minute')}:${get('second')} NPT`
}

/** `Sat 04 Oct 2026 14:05:09 NPT` — what `date` prints. */
export function formatDateTime(date: Date): string {
  const weekday = formatter({ weekday: 'short' }).format(date)
  const day = formatter({ day: '2-digit' }).format(date)
  const month = formatter({ month: 'short' }).format(date)
  const year = formatter({ year: 'numeric' }).format(date)

  return `${weekday} ${day} ${month} ${year}  ${formatClock(date)}`
}

/** Short date only, used in section headings. */
export function formatShortDate(date: Date): string {
  return formatter({ day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

/**
 * Turns the configured uptime in days into the free-form string a real `uptime`
 * prints, e.g. `up 14 days, 3 hours,  2 users,  load average: 0.42`.
 */
export function formatUptime(days: number): string {
  const hours = Math.floor((days % 1) * 24)
  return `${Math.floor(days)} days, ${hours} hours`
}
