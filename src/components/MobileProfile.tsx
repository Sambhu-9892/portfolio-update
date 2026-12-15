import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { ProfileBody } from './ProfileBody'

interface MobileProfileProps {
  open: boolean
  onClose: () => void
  onRunCommand: (command: string) => void
  onOpenProject: (id: string) => void
  onViewAllProjects: () => void
}

/**
 * The profile as a drawer for phones and tablets.
 *
 * Built on the native `<dialog>` element on purpose: the browser supplies the
 * focus trap, the inert background, the Escape handling and the top-layer
 * stacking, so none of that has to be reimplemented (or get subtly wrong).
 */
export function MobileProfile({
  open,
  onClose,
  onRunCommand,
  onOpenProject,
  onViewAllProjects,
}: MobileProfileProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="sheet"
      aria-label="Profile"
      onCancel={(event) => {
        // Escape: let the browser close it, then sync React state.
        event.preventDefault()
        onClose()
      }}
      onClose={onClose}
      onClick={(event) => {
        // Click on the backdrop (the dialog element itself, outside the sheet).
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className="window-bar justify-between">
          <span className="font-mono text-[11px] text-ws-400">profile</span>
          <button type="button" onClick={onClose} className="btn-icon size-7" aria-label="Close profile">
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ProfileBody
            onRunCommand={(command) => {
              onRunCommand(command)
              onClose()
            }}
            onOpenProject={(id) => {
              onOpenProject(id)
              onClose()
            }}
            onViewAllProjects={() => {
              onViewAllProjects()
              onClose()
            }}
          />
        </div>
      </div>
    </dialog>
  )
}
