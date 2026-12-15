import {
  assetUrl,
  availability,
  currentRole,
  email,
  education,
  github,
  headline,
  linkedin,
  location,
  name,
  phone,
  resumeFile,
  role,
  roleLong,
  socialLinks,
  workstation,
} from '../config'
import { achievements } from '../data/achievements'
import { commandCategoryLabels, commandSpecs, getCommandSpec } from '../data/commands'
import { experience as experienceData } from '../data/experience'
import { activities, leadership } from '../data/leadership'
import { featuredProjects, getProject, getProjectLinks, projects } from '../data/projects'
import { skillCategories } from '../data/skills'
import {
  bannerOutro,
  bannerWide,
  directories,
  files,
  neofetchLogo,
  packageJson,
  readme,
  welcomeIntro,
} from '../data/terminal'
import type { CommandContext, CommandEffect, CommandResult, OutputLine, PanelId, Tone } from '../data/types'
import { parseCommand, suggestCommand } from './commandParser'
import { formatClock, formatDateTime, formatUptime } from './datetime'
import { art, blank, block, bullet, columns, errorLine, heading, kv, line, t } from './output'

/**
 * ============================================================================
 *  Command implementations
 * ============================================================================
 *
 *  Every handler is a pure function of its arguments plus the session context,
 *  and returns structured output. None of them touch the DOM, the network or a
 *  real shell — the terminal in the corner is a conversation, not a console.
 */

export type CommandHandler = (args: string[], context: CommandContext) => CommandResult

export interface ExecutionResult {
  /** The line as typed. */
  input: string
  /** Canonical command name, or '' when the input could not be parsed. */
  command: string
  lines: OutputLine[]
  effect?: CommandEffect
}

/** Commands people reach for that this shell deliberately does not provide. */
const unsupportedCommands: Record<string, string> = {
  cd: 'this shell is read-only — there is nowhere else to go.',
  rm: 'read-only shell: nothing here can be deleted.',
  mv: 'read-only shell: nothing here can be moved.',
  touch: 'read-only shell: nothing here can be created.',
  mkdir: 'read-only shell: nothing here can be created.',
  curl: 'this terminal has no network access. Try `contact`.',
  wget: 'this terminal has no network access. Try `contact`.',
  ssh: 'there is no remote host — the session ends in your browser.',
  top: 'one process is running: this page.',
  ps: 'PID 1  browser  0.2% cpu  the only process worth listing.',
  kill: 'nothing to kill. Refresh the page if you want a fresh session.',
  vim: 'there is no editor here. Type `help` for the command list.',
  nano: 'there is no editor here. Type `help` for the command list.',
  apt: 'nothing to install — the portfolio ships fully static.',
}

/* -------------------------------------------------------------------------- */
/*  Shared fragments                                                           */
/* -------------------------------------------------------------------------- */

/** Blue-bordered note printed at the end of a command that opens a panel. */
function panelNote(panel: PanelId, message: string): OutputLine[] {
  return [
    blank(),
    line(t(`+ ${message}`, 'muted'), t(`  (${panel} panel opened)`, 'muted')),
  ]
}

function wrap(text: string, width: number): string[] {
  const words = text.split(/\s+/)
  const rows: string[] = []
  let current = ''

  for (const word of words) {
    if (current.length === 0) {
      current = word
    } else if (current.length + 1 + word.length <= width) {
      current += ` ${word}`
    } else {
      rows.push(current)
      current = word
    }
  }

  if (current) rows.push(current)
  return rows
}

/** Truncates for single-line listings. */
function clip(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

function projectLinkLine(id: string): OutputLine[] {
  const project = getProject(id)
  const links = project ? getProjectLinks(project) : {}
  const rows: OutputLine[] = []

  if (links.repoUrl) {
    rows.push(line(t('  repo   ', 'muted'), t(links.repoUrl, 'blue')))
  }
  if (links.demoUrl) {
    rows.push(line(t('  demo   ', 'muted'), t(links.demoUrl, 'blue')))
  }
  if (links.caseStudyUrl) {
    rows.push(line(t('  write-up ', 'muted'), t(links.caseStudyUrl, 'blue')))
  }
  if (rows.length === 0) {
    rows.push(line(t('  links  ', 'muted'), t('not published yet', 'muted')))
  }

  return rows
}

/* -------------------------------------------------------------------------- */
/*  Handlers                                                                   */
/* -------------------------------------------------------------------------- */

const handlers: Record<string, CommandHandler> = {
  /* ---------------------------------------------------------- navigation -- */

  welcome: () => ({
    lines: [
      line(t('$ welcome', 'green', true)),
      blank(),
      ...art(bannerWide, 'blue'),
      blank(),
      ...block(welcomeIntro, 'default'),
      blank(),
      line(t(bannerOutro, 'muted')),
    ],
  }),

  banner: () => ({
    lines: [...art(bannerWide, 'blue'), blank(), line(t(bannerOutro, 'muted'))],
  }),

  help: () => {
    const lines: OutputLine[] = [
      line(t('Available commands', 'default', true)),
      blank(),
    ]

    for (const [category, label] of Object.entries(commandCategoryLabels)) {
      const specs = commandSpecs.filter((spec) => spec.category === category)
      if (specs.length === 0) continue

      lines.push(heading(label))
      for (const spec of specs) {
        const usage = spec.usage ?? spec.name
        lines.push(
          line(t('  ', undefined), t(usage.padEnd(18), 'green'), t(clip(spec.summary, 58), 'muted')),
        )
      }
      lines.push(blank())
    }

    lines.push(
      line(t('Keyboard', 'default', true)),
      blank(),
      line(t('  Enter      ', 'green'), t('  run the command', 'muted')),
      line(t('  ↑ / ↓      ', 'green'), t('  previous / next command', 'muted')),
      line(t('  Tab        ', 'green'), t('  complete the command or argument', 'muted')),
      line(t('  Ctrl+L     ', 'green'), t('  clear the terminal', 'muted')),
      line(t('  Ctrl+C     ', 'green'), t('  cancel the current line', 'muted')),
      line(t('  Escape     ', 'green'), t('  close a panel or the profile', 'muted')),
      blank(),
      line(t('Tip: every command also opens a readable panel on the side.', 'muted')),
    )

    return { lines }
  },

  about: () => ({
    lines: [
      line(t(`${name} — ${role}`, 'default', true)),
      line(t(`${roleLong} · ${location}`, 'muted')),
      blank(),
      heading('Background'),
      bullet(`${education[0].program}, ${education[0].status.toLowerCase()}, ${education[0].institution}.`),
      bullet(`${currentRole}.`),
      bullet('Troubleshoot network and system problems, and support the infrastructure behind them.'),
      bullet('Hands-on with AWS EC2 and S3, Docker, Kubernetes, Jenkins and GitHub Actions.'),
      blank(),
      heading('Interests'),
      bullet('Cloud infrastructure and infrastructure automation.'),
      bullet('Networking, system administration and troubleshooting.'),
      bullet('Offensive cybersecurity, application security and detection.'),
      blank(),
      heading('Right now'),
      bullet('Building practical projects across DevOps, cloud and security.'),
      bullet('Moving from running infrastructure by hand to automating it.'),
      blank(),
      line(t(`"${headline}"`, 'muted')),
      ...panelNote('about', 'Full introduction'),
    ],
    effect: { panel: 'about' },
  }),

  experience: () => {
    const lines: OutputLine[] = [line(t('Experience', 'default', true)), blank()]

    for (const entry of experienceData) {
      lines.push(line(t('▌ ', 'blue'), t(entry.role, 'default', true), t(`  ·  ${entry.organisation}`, 'muted')))
      lines.push(line(t('  ', undefined), t(entry.period, 'yellow'), entry.location ? t(`  ·  ${entry.location}`, 'muted') : null))
      lines.push(line(t('  ', undefined), t(clip(entry.summary, 84), 'muted')))
      for (const responsibility of entry.responsibilities.slice(0, 3)) {
        lines.push(line(t('    ├─ ', 'muted'), t(responsibility, 'default')))
      }
      if (entry.responsibilities.length > 3) {
        lines.push(line(t('    └─ ', 'muted'), t(`+${entry.responsibilities.length - 3} more in the panel`, 'muted')))
      }
      lines.push(blank())
    }

    lines.push(...panelNote('experience', 'Full timeline'))
    return { lines, effect: { panel: 'experience' } }
  },

  skills: () => {
    const lines: OutputLine[] = [
      line(t('Skills', 'default', true)),
      line(t('Grouped by what I use them for — no invented percentages.', 'muted')),
      blank(),
    ]

    for (const category of skillCategories) {
      lines.push(heading(category.title))
      for (const group of category.groups) {
        lines.push(line(t(`  ${group.label}`, 'cyan'), t('  ', undefined), t(group.items.map((item) => item.name).join(' · '), 'default')))
      }
      lines.push(blank())
    }

    lines.push(...panelNote('skills', 'Skills with notes on how I use them'))
    return { lines, effect: { panel: 'skills' } }
  },

  projects: (args) => {
    const id = args[0]

    if (id) return handlers.project([id], { history: [] })

    const lines: OutputLine[] = [
      line(t(`Projects (${projects.length})`, 'default', true)),
      blank(),
    ]

    projects.forEach((project, index) => {
      const number = String(index + 1).padStart(2, '0')
      lines.push(
        line(
          t(`  ${number}  `, 'muted'),
          t(project.id.padEnd(22), 'green'),
          t(`${clip(project.title, 40)}`, 'default', true),
        ),
      )
      lines.push(line(t('      ', undefined), t(clip(project.summary, 84), 'muted')))
    })

    lines.push(
      blank(),
      line(t('Detail: ', 'muted'), t('project <id>', 'green'), t('   e.g. ', 'muted'), t('project k8s-monitoring', 'green')),
      ...panelNote('projects', 'Project gallery'),
    )

    return { lines, effect: { panel: 'projects' } }
  },

  project: (args) => {
    const id = args[0]

    if (!id) {
      return {
        lines: [
          errorLine('project', 'missing argument'),
          line(t(`usage: project <id>`, 'muted')),
          line(t(`ids: ${projects.map((project) => project.id).join(', ')}`, 'muted')),
        ],
      }
    }

    const project = getProject(id)

    if (!project) {
      const close = suggestCommand(id)
      return {
        lines: [
          errorLine('project', `${id}: no such project`),
          line(
            t('try: ', 'muted'),
            ...(close && getProject(close)
              ? [t(`project ${close}`, 'green')]
              : [t('projects', 'green'), t('  — list every id', 'muted')]),
          ),
        ],
      }
    }

    const lines: OutputLine[] = [
      line(t(project.title, 'default', true)),
      line(
        t(project.kind ?? project.category, 'yellow'),
        project.status ? t(`  ·  ${project.status}`, 'muted') : null,
      ),
      blank(),
      ...wrap(project.summary, 78).map((row) => line(t(`  ${row}`, 'default'))),
      blank(),
      heading('Stack'),
      line(t('  ', undefined), t(project.tech.join(' · '), 'cyan')),
      blank(),
      heading('Highlights'),
      ...project.highlights.map((highlight) => bullet(highlight)),
    ]

    if (project.scopeNote) {
      lines.push(blank(), heading('Scope'), ...wrap(project.scopeNote, 78).map((row) => line(t(`  ${row}`, 'muted'))))
    }

    lines.push(blank(), heading('Links'), ...projectLinkLine(project.id))
    lines.push(...panelNote('projects', 'Project card'))

    return { lines, effect: { panel: 'projects', focusProject: project.id } }
  },

  education: () => {
    const lines: OutputLine[] = [line(t('Education', 'default', true)), blank()]

    for (const record of education) {
      lines.push(line(t('▌ ', 'blue'), t(record.institution, 'default', true)))
      lines.push(
        line(
          t('  ', undefined),
          t(`${record.program}`, 'green'),
          record.degree ? t(` — ${record.degree}`, 'default') : null,
        ),
      )
      lines.push(line(t('  ', undefined), t(record.status, 'yellow'), t(`  ·  ${record.period}`, 'muted')))
      if (record.location) lines.push(line(t('  ', undefined), t(record.location, 'muted')))
      if (record.description) lines.push(line(t('  ', undefined), t(record.description, 'muted')))
      if (record.focus.length > 0) {
        lines.push(blank(), line(t('  focus: ', 'muted'), t(record.focus.join(' · '), 'cyan')))
      }
      lines.push(blank())
    }

    lines.push(...panelNote('education', 'Education details'))
    return { lines, effect: { panel: 'education' } }
  },

  contact: () => ({
    lines: [
      line(t('Contact', 'default', true)),
      line(t(availability, 'green')),
      blank(),
      kv('email', email ? [t(email, 'blue')] : [t('not configured', 'muted')]),
      kv('phone', phone ? [t(phone, 'blue')] : [t('not configured', 'muted')]),
      kv('github', github ? [t(github.replace(/^https?:\/\//, ''), 'blue')] : [t('not configured', 'muted')]),
      kv('linkedin', linkedin ? [t(linkedin.replace(/^https?:\/\//, ''), 'blue')] : [t('not configured', 'muted')]),
      kv('location', [t(location, 'default')]),
      kv('résumé', resumeFile ? [t(assetUrl(resumeFile), 'blue')] : [t('not configured', 'muted')]),
      blank(),
      line(t('Links above are clickable. The email address copies to the clipboard', 'muted')),
      line(t('from the contact panel.', 'muted')),
      ...panelNote('contact', 'Contact details'),
    ],
    effect: { panel: 'contact' },
  }),

  /* --------------------------------------------------------- information -- */

  whoami: () => ({
    lines: [
      line(t(workstation.user, 'green', true)),
      line(t(role, 'default')),
      line(t(roleLong, 'default')),
    ],
  }),

  neofetch: () => {
    const info: OutputLine[] = [
      line(t(`${workstation.user}@${workstation.host}`, 'green', true), t('  ────────────', 'muted')),
      kv('OS', workstation.os, { keyTone: 'blue' }),
      kv('Kernel', workstation.kernel),
      kv('Shell', workstation.shell),
      kv('Terminal', workstation.terminal),
      kv('Uptime', formatUptime(workstation.uptimeDays)),
      blank(),
      kv('Location', location),
      kv('Languages', 'Python · JavaScript · TypeScript · Bash · SQL'),
      kv('Stack', 'AWS · Docker · Kubernetes · Jenkins · Prometheus'),
      kv('Focus', 'Cloud · DevOps · Networking · Security'),
      kv('Projects', `${projects.length} loaded · ${featuredProjects.length} featured`),
    ]

    return {
      lines: [
        ...columns(neofetchLogo, info),
        blank(),
        line(t('  ', undefined), ...socialLinks().flatMap((link) => [t(`${link.label}: `, 'muted'), t(link.handle, 'blue'), t('   ', undefined)])),
      ],
    }
  },

  resume: (args) => {
    if (args[0] && !/^\.?\/?resume(\.pdf)?$/i.test(args[0])) {
      return { lines: [errorLine('resume', `${args[0]}: No such file or directory`)] }
    }

    return {
      lines: resumeFile
        ? [
            kv('file', assetUrl(resumeFile), { keyTone: 'blue' }),
            kv('format', 'PDF'),
            blank(),
            line(t('The link above opens the résumé directly.', 'muted')),
          ]
        : [errorLine('resume', 'no résumé configured — set `resumeFile` in src/config.ts')],
    }
  },

  achievements: () => {
    const lines: OutputLine[] = [line(t('Security community & competition results', 'default', true)), blank()]

    for (const achievement of achievements) {
      lines.push(line(t('▌ ', 'yellow'), t(achievement.title, 'default', true)))
      for (const row of wrap(achievement.description, 76)) lines.push(line(t('  ', undefined), t(row, 'muted')))
      for (const point of achievement.points) lines.push(bullet(point, 'default', '  ├─'))
      lines.push(blank())
    }

    lines.push(line(t('All findings were reported responsibly and in scope.', 'muted')))
    lines.push(...panelNote('experience', 'Timeline with this work'))

    return { lines, effect: { panel: 'experience' } }
  },

  leadership: () => {
    const lines: OutputLine[] = [line(t('Beyond the terminal', 'default', true)), blank(), heading('Leadership')]

    for (const item of leadership) {
      lines.push(line(t('▌ ', 'blue'), t(item.role, 'default', true), t(`  ·  ${item.organisation}`, 'muted')))
      lines.push(line(t('  ', undefined), t(item.period, 'yellow')))
      for (const point of item.points) lines.push(bullet(point, 'muted', '  ├─'))
      lines.push(blank())
    }

    lines.push(heading('Activity'))
    for (const group of activities) {
      lines.push(line(t('▌ ', 'violet'), t(group.title, 'default', true)))
      for (const point of group.points) lines.push(bullet(point, 'muted', '  ├─'))
      lines.push(blank())
    }

    return { lines }
  },

  /* ------------------------------------------------------------- utility -- */

  ls: () => {
    const entries: [string, Tone][] = [
      ...directories.map((directory): [string, Tone] => [directory, 'blue']),
      ...files.map((file): [string, Tone] => [file, 'green']),
    ]

    const width = 22
    const columnsCount = 3
    const lines: OutputLine[] = []

    for (let index = 0; index < entries.length; index += columnsCount) {
      const row = entries.slice(index, index + columnsCount)
      lines.push(
        line(
          ...row.flatMap(([label, tone], column) => [
            column === row.length - 1 ? t(label, tone) : t(label.padEnd(width), tone),
          ]),
        ),
      )
    }

    lines.push(blank(), line(t(`${directories.length} directories, ${files.length} files`, 'muted')))
    lines.push(line(t('tip: ', 'muted'), t('cat README.md', 'green'), t(' — start here', 'muted')))

    return { lines }
  },

  cat: (args) => {
    const target = args[0]

    if (!target) {
      return {
        lines: [errorLine('cat', 'missing operand'), line(t('usage: cat <file>', 'muted')), line(t(`files: ${files.join(', ')}`, 'muted'))],
      }
    }

    if (directories.includes(target)) {
      return { lines: [errorLine('cat', `${target}: Is a directory`), line(t(`try: ls ${target}`, 'muted'))] }
    }

    const name = target.toLowerCase().replace(/^\.?\//, '')

    if (name === 'resume.pdf') {
      return {
        lines: [
          errorLine('cat', `${target}: binary file`),
          line(t('PDFs are not text — use ', 'muted'), t('resume', 'green'), t(' to open it.', 'muted')),
        ],
      }
    }

    if (name === 'readme.md') {
      return { lines: colouriseFile(readme) }
    }

    if (name === 'package.json') {
      return { lines: colouriseJson(packageJson) }
    }

    return {
      lines: [
        errorLine('cat', `${target}: No such file or directory`),
        line(t('files: ', 'muted'), ...files.flatMap((file, index) => (index === 0 ? [t(file, 'green')] : [t(', ', 'muted'), t(file, 'green')]))),
      ],
    }
  },

  file: (args) => {
    const target = args[0]

    if (!target) {
      return { lines: [errorLine('file', 'missing operand'), line(t('usage: file <file>', 'muted'))] }
    }

    const name = target.toLowerCase().replace(/^\.?\//, '')

    if (directories.includes(`${name.replace(/\/$/, '')}/`)) {
      return { lines: [line(t(`${target}: `, 'default'), t('directory', 'blue'))] }
    }

    if (name === 'readme.md') {
      return { lines: [line(t(`${target}: `, 'default'), t('ASCII text, UTF-8', 'green'))] }
    }

    if (name === 'package.json') {
      return { lines: [line(t(`${target}: `, 'default'), t('JSON text data', 'green'))] }
    }

    if (name === 'resume.pdf') {
      return {
        lines: [
          line(t(`${target}: `, 'default'), t('PDF document, version 1.4', 'green')),
          line(t('use ', 'muted'), t('resume', 'green'), t(' to open it.', 'muted')),
        ],
      }
    }

    return {
      lines: [
        errorLine('file', `${target}: cannot open (No such file or directory)`),
        line(t('files: ', 'muted'), ...files.flatMap((file, index) => (index === 0 ? [t(file, 'green')] : [t(', ', 'muted'), t(file, 'green')]))),
      ],
    }
  },

  pwd: () => ({ lines: [line(t(workstation.cwd, 'default'))] }),

  date: () => ({ lines: [line(t(formatDateTime(new Date()), 'default'))] }),

  uptime: () => ({
    lines: [
      line(
        t(` ${formatClock(new Date())}  `, 'muted'),
        t(`up ${formatUptime(workstation.uptimeDays)}, `, 'default'),
        t(`1 user,  `, 'muted'),
        t('load average: 0.14, 0.11, 0.09', 'default'),
      ),
      blank(),
      line(t('Sessions are not counted anywhere. This page is static.', 'muted')),
    ],
  }),

  history: (_args, context) => {
    if (context.history.length === 0) {
      return { lines: [line(t('No commands yet in this session.', 'muted'))] }
    }

    return {
      lines: context.history.map((entry, index) =>
        line(t(`  ${String(index + 1).padStart(3)}  `, 'muted'), t(entry, 'default')),
      ),
    }
  },

  echo: (args) => ({
    lines: args.length > 0 ? [line(t(args.join(' '), 'default'))] : [line('', 'default')],
  }),

  man: (args) => {
    const requested = args[0]

    if (!requested) {
      return { lines: [errorLine('man', 'missing operand'), line(t('usage: man <command>', 'muted'))] }
    }

    const spec = getCommandSpec(requested)

    if (!spec) {
      const close = suggestCommand(requested)
      return {
        lines: [
          errorLine('man', `${requested}: no such command`),
          close ? line(t('did you mean ', 'muted'), t(close, 'green'), t('?', 'muted')) : line(t('try `help`', 'muted')),
        ],
      }
    }

    const lines: OutputLine[] = [
      line(t(`${spec.name.toUpperCase()}`, 'default', true)),
      blank(),
      line(t('  ' + (spec.usage ?? spec.name), 'green')),
      blank(),
      ...wrap(spec.summary, 76).map((row) => line(t(`  ${row}`, 'default'))),
      blank(),
      kv('category', commandCategoryLabels[spec.category] ?? spec.category),
    ]

    if (spec.aliases?.length) {
      lines.push(kv('aliases', spec.aliases.join(', ')))
    }

    if (spec.args?.length) {
      lines.push(blank(), heading('Arguments'))
      for (const arg of spec.args) lines.push(line(t('  ', undefined), t(arg, 'cyan')))
    }

    return { lines }
  },

  /* -------------------------------------------------------------- system -- */

  clear: () => ({ lines: [], effect: { clear: true } }),

  sudo: () => ({
    lines: [
      errorLine('sudo', 'Permission denied: You are not root.'),
      line(t('Try exploring my projects instead.', 'default')),
    ],
  }),

  exit: () => ({
    lines: [
      line(t('logout', 'muted')),
      line(t('There is no session to end — this page is served as a static file.', 'muted')),
      line(t('It will still be here when you come back.', 'muted')),
    ],
  }),
}

/* -------------------------------------------------------------------------- */
/*  Helpers used by handlers                                                    */
/* -------------------------------------------------------------------------- */

/** Dim `#` comments in README.md so the file reads like a real `cat`. */
function colouriseFile(rows: string[]): OutputLine[] {
  return rows.map((row) =>
    row.startsWith('#') ? line(t(row, 'cyan', row.startsWith('# '))) : line(t(row, 'default')),
  )
}

/** Very small JSON highlighter — keys, strings and punctuation. */
function colouriseJson(rows: string[]): OutputLine[] {
  return rows.map((row) => {
    const tokens: OutputLine['tokens'] = []
    const pattern = /("(?:[^"\\]|\\.)*")(\s*:)?|([{}[\],])/g
    let cursor = 0
    let match: RegExpExecArray | null

    while ((match = pattern.exec(row)) !== null) {
      if (match.index > cursor) tokens.push({ text: row.slice(cursor, match.index) })

      if (match[1]) {
        tokens.push({ text: match[1], tone: match[2] ? 'cyan' : 'green' })
        if (match[2]) tokens.push({ text: match[2] })
      } else if (match[3]) {
        tokens.push({ text: match[3], tone: 'muted' })
      }

      cursor = match.index + match[0].length
    }

    if (cursor < row.length) tokens.push({ text: row.slice(cursor) })
    return { tokens }
  })
}

/* -------------------------------------------------------------------------- */
/*  Dispatch                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Runs one input line. Returns `null` for input that should produce no entry at
 * all (empty lines), so the terminal can stay silent instead of printing noise.
 */
export function execute(rawInput: string, context: CommandContext): ExecutionResult | null {
  // People paste or type file paths at a shell. `resume.pdf`, `./resume.pdf`
  // and `/resume.pdf` all mean "show me the résumé", not "command not found".
  if (/^(?:\.{1,2}\/)?\/?resume\.pdf$/i.test(rawInput.trim())) {
    const result = safeRun(handlers.resume, [], context)
    return { input: rawInput, command: 'resume', lines: result.lines, effect: result.effect }
  }

  const parsed = parseCommand(rawInput)

  if (!parsed.ok) {
    if (parsed.message === 'empty command') return null

    if (parsed.unknown) {
      const unsupported = unsupportedCommands[parsed.unknown.toLowerCase()]
      if (unsupported) {
        return { input: rawInput, command: '', lines: [line(t(unsupported, 'muted'))] }
      }

      const close = suggestCommand(parsed.unknown)
      return {
        input: rawInput,
        command: '',
        lines: [
          errorLine('bash', `${parsed.unknown}: command not found`),
          line(t('run ', 'muted'), t('help', 'green'), t(' for the command list', 'muted')),
          ...(close ? [line(t('did you mean ', 'muted'), t(close, 'green'), t('?', 'muted'))] : []),
        ],
      }
    }

    return { input: rawInput, command: '', lines: [errorLine('bash', parsed.message)] }
  }

  const handler = handlers[parsed.value.name]

  if (!handler) {
    // A registered command with no implementation — a developer error, not a
    // user error, so say so plainly instead of crashing the terminal.
    return {
      input: rawInput,
      command: parsed.value.name,
      lines: [errorLine('bash', `${parsed.value.name}: not implemented yet`)],
    }
  }

  const result = safeRun(handler, parsed.value.args, context)

  return {
    input: rawInput,
    command: parsed.value.name,
    lines: result.lines,
    effect: result.effect,
  }
}

/** A handler must never be able to take the terminal down. */
function safeRun(handler: CommandHandler, args: string[], context: CommandContext): CommandResult {
  try {
    const result = handler(args, context)
    if (!result || !Array.isArray(result.lines)) {
      return { lines: [errorLine('bash', 'command produced no output')] }
    }
    return result
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown error'
    return { lines: [errorLine('bash', `command failed: ${message}`)] }
  }
}

/** The boot screen, also reachable through the `welcome` command. */
export function bootResult(): ExecutionResult {
  return {
    input: 'welcome',
    command: 'welcome',
    lines: handlers.welcome([], { history: [] }).lines,
  }
}
