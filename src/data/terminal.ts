/**
 * Static text that the terminal prints — banners, help copy, the virtual file
 * system. Kept out of the command implementations so the wording can be edited
 * without touching any logic.
 *
 * ASCII art is stored in two sizes: `wide` is the full figlet banner and
 * `compact` is used when the terminal is too narrow to fit it (phones).
 * Trailing whitespace is trimmed by the renderer so the art never shifts.
 */

/** Full-width banner for `welcome` / `banner`. ~19 columns, 5 rows. */
export const bannerWide = [
  '  ____  ______   __',
  ' / ___||  _ \\ \\ / /',
  ' \\___ \\| |_) \\ V /',
  '  ___) |  __/ | |',
  ' |____/|_|    |_|',
]

/** Narrow banner for small screens. ~16 columns, 4 rows. */
export const bannerCompact = [
  '  ___ _____   __',
  ' / __| _ \\ \\ / /',
  ' \\__ \\  _/\\ V /',
  ' |___/_|   |_|',
]

/** The figurine beside the `neofetch` output. ~22 columns. */
export const neofetchLogo = [
  '        .--.       ',
  '       |o_o |      ',
  '       |:_/ |      ',
  '      //   \\ \\     ',
  '     (|     | )    ',
  "    /'\\_   _/`\\    ",
  '    \\___)=(___/    ',
]

/** Intro paragraphs printed after the banner on boot. */
export const welcomeIntro = [
  'Welcome to my developer workstation.',
  '',
  `I'm ${'Samyam Bista'}, a Network and DevOps Intern`,
  'exploring cloud infrastructure, automation,',
  'network security, and offensive security.',
  '',
  "Type 'help' to explore my portfolio.",
]

/** Printed by `banner`. */
export const bannerOutro = 'Building, automating, and securing systems.'

/** `cat README.md`. */
export const readme = [
  '# Samyam Bista',
  '',
  'Interactive terminal portfolio of Samyam Bista — Network and DevOps',
  'Intern, exploring cloud infrastructure, infrastructure automation,',
  'networking, system administration and offensive cybersecurity.',
  '',
  'This site is a simulated Linux workstation. The shell is a small, safe',
  'command interpreter implemented in TypeScript: it never spawns a process,',
  'never touches the network and never reads anything from your machine.',
  '',
  'Everything you see is real content from src/config.ts and src/data/*.ts.',
  'The same commands are available from the dock at the bottom of the screen,',
  'and each one also opens a readable panel.',
  '',
  'Useful commands:',
  '  help        list every command, grouped by category',
  '  about       who I am and what I am working towards',
  '  projects    featured work, and `project <id>` for the detail',
  '  skills      technologies grouped by what they are used for',
  '  neofetch    system summary',
  '  contact     how to reach me',
]

/** `cat package.json` — a joke, but a valid-looking one. */
export const packageJson = [
  '{',
  '  "name": "samyam-bista-portfolio",',
  '  "version": "1.0.0",',
  '  "private": true,',
  '  "description": "A Linux workstation that happens to be a portfolio.",',
  '  "scripts": {',
  '    "start": "open ./",',
  '    "build": "docker compose up -d",',
  '    "deploy": "git push origin main"',
  '  },',
  '  "keywords": ["devops", "cloud", "networking", "security"],',
  '  "license": "SEE LICENSE IN LICENSE"',
  '}',
]

/** The virtual directory listing printed by `ls` and `tree`. */
export const directories = ['about/', 'experience/', 'skills/', 'projects/', 'education/', 'contact/']

export const files = ['README.md', 'package.json', 'resume.pdf']

/** Hints shown under the prompt, in order. */
export const promptTips = [
  "Try 'neofetch' for a system summary.",
  "Try 'projects' or 'about'.",
  'Tab completes commands · ↑ ↓ walks the history.',
  "Try 'sudo' — it is worth it.",
  "Try 'skills' or 'contact'.",
  "Ctrl+L clears the terminal.",
]

/** Descriptions used by the dock tooltips and `help`. */
export const panelTitles: Record<string, string> = {
  about: 'About',
  experience: 'Experience',
  skills: 'Skills',
  projects: 'Projects',
  education: 'Education',
  contact: 'Contact',
}
