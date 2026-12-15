import { ProfileBody } from './ProfileBody'

interface ProfileSidebarProps {
  onRunCommand: (command: string) => void
  onOpenProject: (id: string) => void
  onViewAllProjects: () => void
  onClose?: () => void
}

/**
 * The right-hand rail. Sticky on desktop, hidden below `lg` where the same
 * content is served by the mobile sheet instead.
 */
export function ProfileSidebar({ onRunCommand, onOpenProject, onViewAllProjects }: ProfileSidebarProps) {
  return (
    <aside
      aria-label="Profile"
      className="rail hidden w-[19rem] shrink-0 border-l lg:block xl:w-[21rem]"
    >
      <ProfileBody
        onRunCommand={onRunCommand}
        onOpenProject={onOpenProject}
        onViewAllProjects={onViewAllProjects}
      />
    </aside>
  )
}
