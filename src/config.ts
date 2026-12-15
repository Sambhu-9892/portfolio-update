/**
 * ============================================================================
 *  SITE CONFIGURATION  —  edit everything here
 * ============================================================================
 *
 *  This is the ONLY file you need to touch to personalise the portfolio.
 *  Anything left as an empty string (`''`) is automatically hidden from the
 *  website: social buttons, contact cards and project links simply do not
 *  render until you fill in a real value.
 *
 *  Quick checklist before you push:
 *    [ ] email / phone / github / linkedin
 *    [ ] avatar.src              -> drop a photo at public/avatar.png
 *    [ ] resumeFile              -> the PDF in public/
 *    [ ] projects[].repoUrl      -> enables the "Code" button
 *    [ ] VITE_BASE in .env       -> match your GitHub Pages repo name
 *
 *  Never invent URLs here — leave a field empty and the UI hides it.
 */

import type { ProjectLinks } from './data/types'

/* -------------------------------------------------------------------------- */
/*  Identity                                                                   */
/* -------------------------------------------------------------------------- */

export const name = 'Samyam Bista'

export const initials = 'spy'

/** Username shown in the terminal prompt. */
export const user = 'samyam'

/** Short role, shown under the name in the sidebar and in `whoami`. */
export const role = 'Network and DevOps Intern'

/** Longer role used for meta tags and the `neofetch` block. */
export const roleLong = 'Cloud and Cybersecurity Enthusiast'

/** Role as it appears on your CV — used where accuracy matters. */
export const currentRole = 'Network and DevOps Intern at Deerwalk Groups'

export const headline = 'Building, automating, and securing systems.'

/** One line describing what the work actually involves. */
export const tagline =
  'Containerising applications, deploying them to Kubernetes, wiring up monitoring — then going back through what I shipped looking for the weak points.'

export const location = 'Kathmandu, Nepal'

/** Badges in the sidebar. Set `''` to hide a badge entirely. */
export const availability = 'Available for internships'
export const remoteWork = 'Open to remote work'

/* -------------------------------------------------------------------------- */
/*  Avatar                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Profile image. `public/avatar.svg` ships with the repo as a placeholder.
 * To use a photo instead, drop a square image in `public/` and change `src`:
 *
 *     src: 'avatar.png'
 *
 * If the file is missing the UI falls back to the monogram, so a wrong path
 * never renders as a broken image.
 */
export const avatar = {
  src: 'avatar.svg',
  alt: `${name} — profile photo`,
}

/* -------------------------------------------------------------------------- */
/*  Contact & social links                                                     */
/*                                                                            */
/*  Leave a value as '' to hide the corresponding button / contact card.      */
/* -------------------------------------------------------------------------- */

export const email: string = 'ssmyam88@gmail.com'

export const phone: string = '+977-986-545-3290'

export const github: string = 'https://github.com/Sambhu-9892'

export const linkedin: string = 'https://linkedin.com/in/samyam-bista-9720012a8'

/** Optional extras — also hidden while empty. */
export const twitter: string = ''
export const blog: string = ''

/* -------------------------------------------------------------------------- */
/*  Résumé                                                                    */
/* -------------------------------------------------------------------------- */

/** Your CV lives at public/resume.pdf. Rename the file? Update this too. */
export const resumeFile = 'resume.pdf'

/* -------------------------------------------------------------------------- */
/*  Terminal workstation                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Identity of the fake workstation shown on screen. Everything here is purely
 * cosmetic — the terminal executes a small, safe command set implemented in
 * `src/utils/terminalCommands.ts` and never touches a real shell.
 */
export const workstation = {
  /** Prompt user — `samyam@portfolio`. */
  user,
  host: 'portfolio',
  /** Title-bar path: `samyam@portfolio:~/projects`. */
  path: '~/',
  /** What `pwd` prints. */
  cwd: '/home/samyam/portfolio',
  /** What `neofetch` reports as the operating system. */
  os: 'Portfolio Workstation 1.0 (terminal)',
  kernel: '6.1.0-workstation',
  shell: '/bin/sb',
  terminal: 'xterm-256color',
  /** Timezone used by the top-bar clock and the `date` command. */
  timezone: 'Asia/Kathmandu',
  uptimeDays: 1284,
}

/* -------------------------------------------------------------------------- */
/*  SEO                                                                       */
/* -------------------------------------------------------------------------- */

export const seo = {
  title: 'Samyam Bista | Network & DevOps',
  description:
    'Terminal-style developer portfolio of Samyam Bista — Network and DevOps Intern exploring cloud infrastructure, Kubernetes, Docker, AWS, networking and offensive security.',
  keywords: [
    'Samyam Bista',
    'devops portfolio',
    'cloud portfolio',
    'cybersecurity portfolio',
    'terminal portfolio',
    'Kubernetes',
    'Docker',
    'AWS',
    'Linux',
    'networking',
    'Scapy',
    'Semgrep',
    'OWASP Top 10',
    'intrusion detection',
    'GitHub Pages portfolio',
  ],
  /**
   * The canonical production URL — set to the custom domain so the canonical,
   * Open Graph and Twitter tags are absolute and correct.
   * Leave `''` to auto-detect whatever origin the site is served from.
   */
  siteUrl: 'https://www.samyambista.com.np',
  ogImage: 'og.png', // place at public/og.png (1200x630)
  locale: 'en_US',
}

/* -------------------------------------------------------------------------- */
/*  Education                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * NOTE: `program` is what your registration or transcript calls the degree.
 * Set it to the exact official title.
 */
export const education = [
  {
    institution: 'Deerwalk Institute of Technology',
    program: 'BCCS',
    /** Full official degree title, shown as the sub-line. */
    degree: 'Bachelor of Computer Science and Cyber Security',
    period: 'Dec 2023 – Present',
    status: 'Sixth semester',
    location: 'Kathmandu, Nepal',
    description:
      'Studying networking, operating systems, databases, software engineering and security — and applying them in hands-on infrastructure and security work.',
    focus: [
      'Networking',
      'Cloud computing',
      'Cybersecurity',
      'DevOps',
      'System administration',
      'Software engineering',
    ],
    highlight: true,
  },
  {
    institution: 'Pathshala Nepal Foundation',
    program: '+2',
    degree: 'NEB +2 in Biology',
    period: 'Apr 2021 – Apr 2023',
    status: 'Completed',
    location: 'Kathmandu, Nepal',
    description: 'Higher secondary education (NEB +2).',
    focus: [],
    highlight: false,
  },
]

/** The record highlighted in the education section. */
export const primaryEducation = education[0]

/* -------------------------------------------------------------------------- */
/*  Project links                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Optional override map for project buttons, keyed by project id.
 * Anything you set here is merged over the inline `links` in data/projects.ts
 * and the matching button appears automatically.
 *
 *   projectLinks['sast-semgrep'] = { repoUrl: 'https://github.com/…' }
 */
export const projectLinks: Record<string, ProjectLinks> = {}

/* -------------------------------------------------------------------------- */
/*  Social / contact links (with safe fallbacks)                              */
/* -------------------------------------------------------------------------- */

/** Only returns a link when a real value is configured. */
export function socialLinks(): { label: string; href: string; handle: string }[] {
  const links: { label: string; href: string; handle: string }[] = []

  if (email) {
    links.push({ label: 'Email', href: `mailto:${email}`, handle: email })
  }
  if (github) {
    links.push({ label: 'GitHub', href: github, handle: github.replace(/^https?:\/\//, '') })
  }
  if (linkedin) {
    links.push({
      label: 'LinkedIn',
      href: linkedin,
      handle: linkedin.replace(/^https?:\/\/(www\.)?/, ''),
    })
  }
  if (twitter) {
    links.push({ label: 'X', href: twitter, handle: twitter.replace(/^https?:\/\//, '') })
  }
  if (blog) {
    links.push({ label: 'Blog', href: blog, handle: blog.replace(/^https?:\/\//, '') })
  }

  return links
}

export const baseUrl: string = import.meta.env.BASE_URL

/** Public asset URL that respects the GitHub Pages subpath. */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  return `${baseUrl}${clean}`
}

/** Absolute URL to the deployed site, for SEO tags. */
export function siteOrigin(): string {
  if (seo.siteUrl) return seo.siteUrl.replace(/\/$/, '')
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin
  }
  return ''
}
