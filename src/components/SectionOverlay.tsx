import { Suspense, lazy, useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { PanelId } from '../data/types'
import { panelTitles } from '../data/terminal'

/* Panels are code-split: the terminal is the landing view, so none of this
   needs to be in the initial bundle. */
const panels = {
  about: lazy(() => import('./panels/AboutPanel')),
  experience: lazy(() => import('./panels/ExperiencePanel')),
  skills: lazy(() => import('./panels/SkillsPanel')),
  projects: lazy(() => import('./panels/ProjectsPanel')),
  education: lazy(() => import('./panels/EducationPanel')),
  contact: lazy(() => import('./panels/ContactPanel')),
} satisfies Record<PanelId, React.LazyExoticComponent<React.ComponentType<PanelProps>>>

export interface PanelProps {
  /** Project to highlight, set when opened from `project <id>`. */
  focusProject?: string
  /** Runs a terminal command from inside a panel. */
  onRunCommand?: (command: string) => void
}

interface SectionOverlayProps extends PanelProps {
  panel: PanelId | null
  onClose: () => void
}

/**
 * The visual half of every navigation command.
 *
 * Deliberately **not** modal. Running `projects` should print output and open
 * the gallery at the same time — not slam a dialog over the terminal and block
 * the next command. So the panel is a non-modal `<dialog>` in the top layer:
 * the prompt stays live, Escape closes it, focus moves in on open and returns
 * to the prompt on close.
 */
export function SectionOverlay({ panel, onClose, focusProject, onRunCommand }: SectionOverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (panel && !dialog.open) {
      dialog.show()
      // Move focus into the panel without trapping it.
      window.requestAnimationFrame(() => headingRef.current?.focus())
    } else if (!panel && dialog.open) {
      dialog.close()
    }
  }, [panel])

  // Escape closes the panel from anywhere, since a non-modal dialog does not
  // emit `cancel` on its own.
  useEffect(() => {
    if (!panel) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const target = event.target as HTMLElement | null
      if (target?.tagName === 'INPUT' || target?.isContentEditable) return
      event.preventDefault()
      onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, panel])

  const Panel = panel ? panels[panel] : null
  const title = panel ? panelTitles[panel] : ''

  return (
    <dialog
      ref={dialogRef}
      className="sidepanel"
      aria-label={panel ? `${title} — details` : undefined}
      onClose={onClose}
    >
      {panel && Panel ? (
        <>
          <div className="window-bar shrink-0 justify-between">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="truncate font-mono text-[11px] font-normal text-ws-400 outline-none"
            >
              <span className="text-term-green">~/</span>
              {title.toLowerCase()}
            </h2>
            <button type="button" onClick={onClose} className="btn-icon size-7" aria-label="Close panel">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
            <Suspense fallback={<p className="font-mono text-xs text-ws-500">loading {title.toLowerCase()}…</p>}>
              <Panel focusProject={focusProject} onRunCommand={onRunCommand} />
            </Suspense>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-ws-500 bg-ws-700 px-4 py-2">
            <p className="truncate font-mono text-[11px] text-ws-500">Esc closes · same content as the command</p>
            <button type="button" onClick={onClose} className="btn font-mono text-[11px]">
              Close
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  )
}