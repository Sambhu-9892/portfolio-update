import { navItems, type NavItem } from '../data/navigation'
import type { PanelId } from '../data/types'

interface NavigationBarProps {
  activePanel: PanelId | null
  onSelect: (item: NavItem) => void
}

/**
 * The floating dock.
 *
 * Every button dispatches the same command the keyboard would, so navigation
 * cannot drift from the shell. Implemented as a tablist-style toolbar with
 * arrow-key support, which keeps it fully usable without a pointer.
 */
export function NavigationBar({ activePanel, onSelect }: NavigationBarProps) {
  const move = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return

    event.preventDefault()
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('button[data-nav]'),
    )
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (index === -1) return

    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % buttons.length
    if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = buttons.length - 1

    buttons[next]?.focus()
  }

  return (
    <nav className="dock" aria-label="Portfolio sections">
      <div className="dock-inner" role="toolbar" aria-label="Sections and commands" onKeyDown={move}>
        {navItems.map((item) => {
          const isActive = item.panel !== undefined && item.panel === activePanel
          const Icon = item.icon

          return (
            <button
              key={item.id}
              type="button"
              data-nav
              data-active={isActive || undefined}
              onClick={() => onSelect(item)}
              className={`dock-item ${isActive ? 'dock-item-active' : ''}`}
              aria-label={item.label}
              aria-pressed={isActive}
              title={item.label}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="dock-tip" role="tooltip">
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
