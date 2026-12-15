import {
  Briefcase,
  FolderGit2,
  GraduationCap,
  Home,
  LifeBuoy,
  Mail,
  User,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { PanelId } from './types'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  /**
   * Terminal command dispatched when the item is activated — the dock and the
   * keyboard run the exact same code path.
   */
  command: string
  /** Visual panel this item opens, if any. Drives the active state. */
  panel?: PanelId
}

/** Order here is the order of the floating dock, left to right. */
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, command: 'banner' },
  { id: 'about', label: 'About', icon: User, command: 'about', panel: 'about' },
  { id: 'experience', label: 'Experience', icon: Briefcase, command: 'experience', panel: 'experience' },
  { id: 'skills', label: 'Skills', icon: Wrench, command: 'skills', panel: 'skills' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, command: 'projects', panel: 'projects' },
  { id: 'education', label: 'Education', icon: GraduationCap, command: 'education', panel: 'education' },
  { id: 'contact', label: 'Contact', icon: Mail, command: 'contact', panel: 'contact' },
  { id: 'help', label: 'Help', icon: LifeBuoy, command: 'help' },
]
