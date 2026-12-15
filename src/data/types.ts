import type { LucideIcon } from 'lucide-react'

/** A single step in an architecture / workflow diagram. */
export interface DiagramStep {
  label: string
  /** Optional small caption under the label. */
  note?: string
  /** Highlighted step (e.g. the focus of the project). */
  accent?: boolean
}

export interface ProjectLinks {
  repoUrl?: string
  demoUrl?: string
  /** Optional write-up / case study URL. */
  caseStudyUrl?: string
}

export interface Project {
  /** Stable id, also used as the anchor id and link key. */
  id: string
  title: string
  /** One line used on the compact card. */
  summary: string
  /** Domain grouping, drives filtering and section colour. */
  category: 'cybersecurity' | 'devops' | 'cloud' | 'networking'
  /** Short descriptor shown in the meta row, e.g. "Academic project". */
  kind?: string
  /** Free-form context badge, e.g. "Ongoing". */
  status?: string
  icon: LucideIcon
  /** Accent colour token used for glows and borders. */
  accent: 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'
  tech: string[]
  /** The problem this project exists to solve. */
  problem: string
  /** What was actually built. */
  solution: string
  /** Diagram nodes, top to bottom. */
  architecture: DiagramStep[]
  /** Caption for the architecture diagram. */
  architectureLabel?: string
  /** Bullet points of concrete technical details. */
  highlights: string[]
  /** Honest scope note — what this is *not*. Keeps claims accurate. */
  scopeNote?: string
  links: ProjectLinks
  /** Shown large in the "featured" spotlight. */
  featured?: boolean
}

/** One entry in the experience timeline. */
export interface ExperienceEntry {
  id: string
  role: string
  organisation: string
  location?: string
  period: string
  type: 'work' | 'project' | 'activity'
  summary: string
  responsibilities: string[]
  tech?: string[]
}

export interface SkillItem {
  name: string
  /** Optional one-line clarification of how the skill is used. */
  note?: string
}

export interface SkillCategory {
  id: string
  title: string
  icon: LucideIcon
  accent: 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'
  description: string
  groups: { label: string; items: SkillItem[] }[]
}

/* -------------------------------------------------------------------------- */
/*  Terminal                                                                   */
/* -------------------------------------------------------------------------- */

/** Colours a piece of terminal output can be painted with. */
export type Tone = 'default' | 'muted' | 'blue' | 'green' | 'yellow' | 'red' | 'cyan' | 'violet'

/** A coloured run of text. A line is a list of tokens so output can be
 *  syntax-coloured the way a real shell colours paths, keys and links. */
export interface OutputToken {
  text: string
  tone?: Tone
  /** Slightly heavier weight, used for headings inside output. */
  strong?: boolean
}

export interface OutputLine {
  tokens: OutputToken[]
  /** Blank spacer line — cheaper than an empty token list. */
  blank?: boolean
  /**
   * Marks ASCII art that has a narrower variant. The terminal swaps in the
   * compact art when the wide version would overflow, which is how the banner
   * survives a 360px screen without being scaled down.
   */
  art?: boolean
}

/** Visual sections that can be opened from the terminal or the dock. */
export type PanelId = 'about' | 'experience' | 'skills' | 'projects' | 'education' | 'contact'

/** Side effects a command can request after printing its output. */
export interface CommandEffect {
  /** Open a visual panel alongside the terminal output. */
  panel?: PanelId
  /** Highlight a specific project card inside the projects panel. */
  focusProject?: string
  /** Wipe the visible history (the `clear` command). */
  clear?: boolean
}

/** What every command returns. */
export interface CommandResult {
  lines: OutputLine[]
  effect?: CommandEffect
}

/** Everything a command implementation is allowed to touch. */
export interface CommandContext {
  /** Commands entered so far this session, oldest first. */
  history: string[]
}

/** Static description of a command, used by `help`, `man` and Tab completion. */
export interface CommandSpec {
  name: string
  /** Alternative names, e.g. `ll` for `ls`. */
  aliases?: string[]
  summary: string
  category: 'navigation' | 'information' | 'utility' | 'system'
  /** Argument hint shown by `help` and `man`. */
  usage?: string
  /** Values offered for the first argument by Tab completion. */
  args?: string[]
  /**
   * Arguments that can only be known once the whole command table exists —
   * `man <command>` completes to the command names. Resolved lazily by the
   * parser instead of at module-init time, which would read a half-built table.
   */
  completeFrom?: 'commands'
}
