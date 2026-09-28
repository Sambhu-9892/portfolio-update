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

export const initials = 'SB'

/** Used in the hero, the contact card and the footer. */
export const role = 'Cybersecurity & DevOps Enthusiast'

/** The role as it appears on your CV — used where accuracy matters. */
export const currentRole = 'DevOps & IT Intern at Deerwalk Groups'

export const headline = 'Building secure systems and automating infrastructure.'

/** Short line under the headline in the hero section. */
export const tagline =
  'I containerise applications, deploy them to Kubernetes, wire up monitoring — and then look for the weak points I just shipped.'

/** Longer form of the role, used for meta tags and the about page. */
export const roleLong = 'Cybersecurity, DevOps, Cloud & Networking'

export const location = 'Mitrapark, Kathmandu, Nepal'

/** Short availability/status pill in the hero. */
export const availability = 'Sixth-semester CSIT student · DevOps & IT Intern at Deerwalk Groups'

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
/*                                                                            */
/*  Your CV lives at public/resume.pdf. Rename the file? Update this too.     */
/*  The download button appears automatically once the file is deployed.      */
/* -------------------------------------------------------------------------- */

export const resumeFile = 'resume.pdf'

/* -------------------------------------------------------------------------- */
/*  SEO                                                                       */
/* -------------------------------------------------------------------------- */

export const seo = {
  title: 'Samyam Bista | Cybersecurity & DevOps',
  description:
    'Cybersecurity and DevOps portfolio of Samyam Bista, featuring projects in cloud infrastructure, Kubernetes, Docker, network security, SAST, intrusion detection and Linux administration.',
  keywords: [
    'Samyam Bista',
    'cybersecurity portfolio',
    'DevOps portfolio',
    'Kubernetes',
    'Docker',
    'AWS',
    'Linux',
    'network security',
    'SAST',
    'Semgrep',
    'intrusion detection',
    'Ansible',
    'OWASP Juice Shop',
    'bug bounty',
    'GitHub Pages portfolio',
  ],
  /**
   * The canonical production URL. Leave `''` and the site auto-detects the
   * URL it is served from (works for both `/` and `/<repo>/` deployments).
   * Fill it in only if you know the final address, e.g.
   *   'https://<your-username>.github.io'
   */
  siteUrl: '',
  ogImage: 'og.png', // place at public/og.png (1200x630)
  locale: 'en_US',
}

/* -------------------------------------------------------------------------- */
/*  Education                                                                 */
/* -------------------------------------------------------------------------- */

export const education = [
  {
    institution: 'Deerwalk Institute of Technology',
    degree: 'B.Sc. in Computer Science and Information Technology',
    period: 'Dec 2023 – Present',
    status: 'Sixth semester',
    description:
      'Studying networks, operating systems, databases, software engineering and security — and applying them in hands-on infrastructure and security work.',
    focus: [
      'Cybersecurity',
      'Cloud computing',
      'Networking',
      'DevOps',
      'System administration',
      'Software engineering',
    ],
    highlight: true,
  },
  {
    institution: 'Pathshala Nepal Foundation',
    degree: 'NEB +2 in Biology',
    period: 'Apr 2021 – Apr 2023',
    status: 'Completed',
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
      handle: linkedin.replace(/^https?:\/\/www\./, ''),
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
