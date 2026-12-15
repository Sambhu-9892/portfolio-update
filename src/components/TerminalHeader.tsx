import { Check, Copy, PanelRightClose, Trash2 } from 'lucide-react'
import { workstation } from '../config'

interface TerminalHeaderProps {
  onClear: () => void
  onCopy: () => void
  copied: boolean
  onToggleSidebar?: () => void
}

/**
 * Window chrome. The three dots are real controls rather than decoration — like
 * the macOS buttons they stand for, each one does the obvious thing, and each
 * has a label so it is reachable by keyboard and announced by a screen reader.
 */
export function TerminalHeader({ onClear, onCopy, copied, onToggleSidebar }: TerminalHeaderProps) {
  return (
    <div className="window-bar relative">
      <div className="flex items-center gap-2" role="group" aria-label="Window controls">
        <button
          type="button"
          onClick={onClear}
          className="window-dot window-dot-red group"
          aria-label="Clear terminal"
          title="Clear terminal (Ctrl+L)"
        >
          <Trash2 className="size-2 opacity-0 transition-opacity group-hover:opacity-80" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleSidebar}
          className="window-dot window-dot-yellow group hidden lg:grid"
          aria-label="Hide profile panel"
          title="Hide profile panel"
        >
          <PanelRightClose className="size-2 opacity-0 transition-opacity group-hover:opacity-80" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onCopy}
          className="window-dot window-dot-green group"
          aria-label="Copy terminal transcript"
          title="Copy terminal transcript"
        >
          {copied ? (
            <Check className="size-2 opacity-80" aria-hidden="true" />
          ) : (
            <Copy className="size-2 opacity-0 transition-opacity group-hover:opacity-80" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="pointer-events-none absolute inset-x-0 mx-auto w-fit max-w-[70%] truncate px-2 text-center font-mono text-[11px] text-ws-400">
        {workstation.user}@{workstation.host}:{workstation.path}
      </p>

      <p className="ml-auto hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ws-500 sm:block">
        {workstation.terminal.split('-')[0]} · read-only
      </p>
    </div>
  )
}
