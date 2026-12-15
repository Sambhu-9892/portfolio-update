import { Radio, User } from 'lucide-react'
import { availability, name, workstation } from '../config'
import { useClock } from '../hooks/useClock'

/**
 * The desktop's top bar: what is running on the left, and the state of the
 * machine on the right. Slim, monospaced and non-interactive apart from the
 * profile button on small screens.
 */
export function DesktopBar({ onOpenProfile }: { onOpenProfile: () => void }) {
  const clock = useClock()

  return (
    <header className="flex h-9 shrink-0 items-center gap-3 border-b border-ws-500 bg-ws-850 px-3 font-mono text-[11px] text-ws-400">
      <span className="flex min-w-0 items-center gap-2">
        <span className="status-dot animate-pulse-ring" aria-hidden="true" />
        <span className="truncate text-ws-300">{name.split(' ')[0]}'s Workstation</span>
      </span>

      <span className="hidden text-ws-500 sm:inline" aria-hidden="true">
        /
      </span>
      <span className="hidden truncate text-ws-500 sm:inline">
        {workstation.user}@{workstation.host}
      </span>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden items-center gap-1.5 md:inline-flex">
          <Radio className="size-3 text-term-green" aria-hidden="true" />
          <span className="text-ws-300">active</span>
        </span>

        <span className="hidden items-center gap-1.5 lg:inline-flex">
          <span className="status-dot" aria-hidden="true" />
          <span className="text-ws-400">{availability}</span>
        </span>

        <time className="tabular-nums text-ws-300" aria-label={`Local time in Nepal: ${clock}`}>
          {clock}
        </time>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Open profile panel"
          className="btn-icon size-6 lg:hidden"
        >
          <User className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
