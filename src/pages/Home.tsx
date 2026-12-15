import { useCallback, useState } from 'react'
import { name, role, roleLong } from '../config'
import { DesktopBar } from '../components/DesktopBar'
import { MobileProfile } from '../components/MobileProfile'
import { NavigationBar } from '../components/NavigationBar'
import { ProfileSidebar } from '../components/ProfileSidebar'
import { SectionOverlay } from '../components/SectionOverlay'
import { Terminal } from '../components/Terminal'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useTerminal } from '../hooks/useTerminal'

/**
 * The workstation.
 *
 * One screen, three regions: the system bar, the terminal, and the profile rail
 * (a drawer below `lg`). The floating dock and the shell share a single command
 * runner, so pressing a button and typing a command are the same action.
 */
export default function Home() {
  const reduceMotion = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  const [profileOpen, setProfileOpen] = useState(false)
  const [sidebarHidden, setSidebarHidden] = useState(false)

  const terminal = useTerminal()

  /** Dock / panel buttons: same output as typing, without a prompt line. */
  const runFromUi = useCallback(
    (command: string) => {
      terminal.run(command, { echo: false })
    },
    [terminal],
  )

  const historyStep = useCallback(
    (direction: 'previous' | 'next', current: string) =>
      direction === 'previous' ? terminal.historyPrevious(current) : terminal.historyNext(),
    [terminal],
  )

  const showSidebar = isDesktop && !sidebarHidden

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-ws-900">
      {/* One h1 for the page. The profile body is rendered twice (rail + mobile
          sheet), so it uses h2/h3 and this carries the document heading. */}
      <h1 className="sr-only">
        {name} — {role}, {roleLong}
      </h1>

      <DesktopBar onOpenProfile={() => setProfileOpen(true)} />

      <div className="flex min-h-0 flex-1 gap-3 p-2 sm:gap-4 sm:p-4">
        {/* Terminal column — about 80% of the desktop width. */}
        <div className="relative flex min-w-0 flex-1 flex-col">
          <Terminal
            entries={terminal.entries}
            onRun={terminal.run}
            onClear={terminal.clearScreen}
            onRestart={terminal.reset}
            onHistoryStep={historyStep}
            onNotice={terminal.printNotice}
            animate={!reduceMotion}
            onToggleSidebar={isDesktop ? () => setSidebarHidden(true) : undefined}
          />

          <NavigationBar
            activePanel={terminal.activePanel}
            onSelect={(item) => runFromUi(item.command)}
          />
        </div>

        {showSidebar ? (
          <ProfileSidebar
            onRunCommand={runFromUi}
            onOpenProject={(id: string) => runFromUi(`project ${id}`)}
            onViewAllProjects={() => runFromUi('projects')}
          />
        ) : null}
      </div>

      {/* Restoring a hidden rail, without a page reload. */}
      {isDesktop && sidebarHidden ? (
        <button
          type="button"
          onClick={() => setSidebarHidden(false)}
          className="btn fixed right-3 top-12 z-30 font-mono text-[11px]"
        >
          Show profile
        </button>
      ) : null}

      <MobileProfile
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        onRunCommand={runFromUi}
        onOpenProject={(id: string) => runFromUi(`project ${id}`)}
        onViewAllProjects={() => runFromUi('projects')}
      />

      <SectionOverlay
        panel={terminal.activePanel}
        focusProject={terminal.focusedProject}
        onClose={terminal.closePanel}
        onRunCommand={runFromUi}
      />
    </div>
  )
}
