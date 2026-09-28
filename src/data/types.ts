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
