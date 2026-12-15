import type { CommandSpec } from './types'
import { projects } from './projects'
import { files } from './terminal'

/**
 * ============================================================================
 *  COMMAND REGISTRY  —  the single source of truth for what the shell accepts
 * ============================================================================
 *
 *  Adding a command takes two steps:
 *    1. add a `CommandSpec` here (it powers `help`, `man` and Tab completion)
 *    2. add the implementation to `src/utils/terminalCommands.ts`
 *
 *  Ordering is the order they appear in `help`.
 */

export const commandSpecs: CommandSpec[] = [
  /* ------------------------------------------------------------ navigation -- */
  {
    name: 'help',
    aliases: ['?'],
    summary: 'List every command, grouped by category.',
    category: 'navigation',
  },
  {
    name: 'about',
    summary: 'Who I am, what I work on and where I am heading.',
    category: 'navigation',
  },
  {
    name: 'experience',
    aliases: ['exp'],
    summary: 'Internship, project work and community security work.',
    category: 'navigation',
  },
  {
    name: 'skills',
    summary: 'Technologies grouped by what I actually use them for.',
    category: 'navigation',
  },
  {
    name: 'projects',
    summary: 'Featured work. Use `project <id>` for one in detail.',
    category: 'navigation',
    usage: 'projects [id]',
    args: projects.map((project) => project.id),
  },
  {
    name: 'education',
    aliases: ['school'],
    summary: 'University and higher secondary background.',
    category: 'navigation',
  },
  {
    name: 'contact',
    aliases: ['links'],
    summary: 'Email, GitHub, LinkedIn and résumé.',
    category: 'navigation',
  },

  /* ----------------------------------------------------------- information -- */
  {
    name: 'whoami',
    summary: 'Print the current user and role.',
    category: 'information',
  },
  {
    name: 'neofetch',
    summary: 'System summary: logo, stack, location, current work.',
    category: 'information',
  },
  {
    name: 'resume',
    summary: 'Link to the résumé PDF.',
    category: 'information',
  },
  {
    name: 'achievements',
    aliases: ['wins'],
    summary: 'CTF results, bug bounty research and real findings.',
    category: 'information',
  },
  {
    name: 'leadership',
    aliases: ['community'],
    summary: 'Event leadership and extracurricular activity.',
    category: 'information',
  },

  /* --------------------------------------------------------------- utility -- */
  {
    name: 'ls',
    summary: 'List the portfolio directories.',
    category: 'utility',
  },
  {
    name: 'cat',
    summary: 'Read a file from the portfolio.',
    category: 'utility',
    usage: 'cat <file>',
    args: files,
  },
  {
    name: 'file',
    summary: 'Identify what kind of file something is.',
    category: 'utility',
    usage: 'file <file>',
    args: files,
  },
  {
    name: 'pwd',
    summary: 'Print the working directory.',
    category: 'utility',
  },
  {
    name: 'date',
    summary: 'Current date and time in Nepal time.',
    category: 'utility',
  },
  {
    name: 'uptime',
    summary: 'How long this workstation has been running.',
    category: 'utility',
  },
  {
    name: 'history',
    summary: 'Commands entered in this session.',
    category: 'utility',
  },
  {
    name: 'echo',
    summary: 'Print the arguments back.',
    category: 'utility',
    usage: 'echo <text>',
  },
  {
    name: 'banner',
    summary: 'Print the banner again.',
    category: 'utility',
  },
  {
    name: 'welcome',
    summary: 'Print the welcome screen again.',
    category: 'utility',
  },
  {
    name: 'man',
    summary: 'Explain one command.',
    category: 'utility',
    usage: 'man <command>',
    completeFrom: 'commands',
  },

  /* ---------------------------------------------------------------- system -- */
  {
    name: 'clear',
    aliases: ['cls'],
    summary: 'Clear the terminal output.',
    category: 'system',
  },
  {
    name: 'project',
    summary: 'Full detail for a single project.',
    category: 'system',
    usage: 'project <id>',
    args: projects.map((project) => project.id),
  },
  {
    name: 'sudo',
    summary: 'Attempt to escalate privileges.',
    category: 'system',
  },
  {
    name: 'exit',
    summary: 'Close the session. (It will still be here.)',
    category: 'system',
  },
]

/**
 * Arguments offered for a command's first argument, or `null` when the command
 * takes nothing completable.
 */
export function argumentsFor(spec: CommandSpec): string[] | null {
  if (spec.completeFrom === 'commands') return commandNames()
  return spec.args && spec.args.length > 0 ? spec.args : null
}

/** Every accepted name, including aliases. */
export function commandNames(): string[] {
  return commandSpecs.flatMap((spec) => [spec.name, ...(spec.aliases ?? [])])
}

/** Resolves an alias to its canonical command name. */
export function resolveCommand(name: string): string | undefined {
  const lower = name.toLowerCase()
  for (const spec of commandSpecs) {
    if (spec.name === lower) return spec.name
    if (spec.aliases?.includes(lower)) return spec.name
  }
  return undefined
}

/** The spec for a command name (already alias-resolved). */
export function getCommandSpec(name: string): CommandSpec | undefined {
  const canonical = resolveCommand(name)
  return commandSpecs.find((spec) => spec.name === canonical)
}

/** Grouped for `help` and the command palette. */
export const commandsByCategory = commandSpecs.reduce<Record<string, CommandSpec[]>>((groups, spec) => {
  const bucket = groups[spec.category] ?? []
  bucket.push(spec)
  groups[spec.category] = bucket
  return groups
}, {})

export const commandCategoryLabels: Record<string, string> = {
  navigation: 'Navigation',
  information: 'Information',
  utility: 'Utility',
  system: 'System',
}
