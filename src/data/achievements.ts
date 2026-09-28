import { Bug, Medal, Target, Trophy } from 'lucide-react'

export interface Achievement {
  id: string
  title: string
  period?: string
  icon: typeof Trophy
  description: string
  points: string[]
}

/**
 * Achievements and security-community activity, taken from the CV.
 * Factual wording — no inflated claims.
 */
export const achievements: Achievement[] = [
  {
    id: 'ctf-thapathali',
    title: '2nd place — CTF, Institute of Engineering, Thapathali Campus',
    icon: Medal,
    description:
      'Second position in a capture-the-flag competition focused on testing a live web application.',
    points: [
      'Tested around 300 endpoints of a Django application.',
      'Found roughly 10 vulnerabilities in the production application used in the sandbox.',
    ],
  },
  {
    id: 'coinbase-bounty',
    title: 'Bug bounty research — Coinbase program & HackerOne',
    icon: Bug,
    description:
      'Reporting vulnerabilities responsibly to web applications and cryptocurrency wallets.',
    points: [
      'Identify and responsibly disclose vulnerabilities through the Coinbase bug bounty program.',
      'Actively reporting bugs on HackerOne for web applications and electronic currency wallets.',
      'Document proof-of-concept, impact assessment and remediation recommendations.',
    ],
  },
  {
    id: 'file-upload-backdoor',
    title: 'Critical file-upload vulnerability identified in-house',
    icon: Target,
    description:
      'Contributed to identifying a critical vulnerability in an in-house application that had been used as a backdoor.',
    points: [
      'Worked with the team to identify how the upload path could be abused.',
      'A direct example of finding a real weakness in a system running in production.',
    ],
  },
]

/** Compact stat row for the hero/about area. */
export const quickStats: { value: string; label: string }[] = [
  { value: '8+', label: 'Custom Semgrep rules' },
  { value: '~300', label: 'Endpoints tested in CTF' },
  { value: '~10', label: 'Vulnerabilities found there' },
  { value: '300+', label: 'Users on a containerised app' },
]
