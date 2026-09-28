import { Award, Code2, Dumbbell, MapPin, Medal, Trophy, Users } from 'lucide-react'

export interface LeadershipItem {
  id: string
  role: string
  organisation: string
  period: string
  icon: typeof Trophy
  description: string
  points: string[]
}

export interface ActivityGroup {
  id: string
  title: string
  icon: typeof Trophy
  accent: 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'sky'
  summary: string
  points: string[]
}

/**
 * Leadership and extracurricular activity.
 * Presented as transferable skills — organising teams and events needs the
 * same planning, communication and follow-through as running an infrastructure
 * change window.
 */
export const leadership: LeadershipItem[] = [
  {
    id: 'mun-event-lead',
    role: 'Event Lead',
    organisation: 'Deerwalk Model United Nations',
    period: '2024 & 2025',
    icon: Users,
    description:
      'Event Lead for two consecutive editions of Deerwalk MUN, coordinating the people and schedule that keep a committee-driven event running.',
    points: [
      'Event Lead for Deerwalk MUN 2024 and Deerwalk MUN 2025.',
      'Coordinated delegates, committees and session scheduling.',
      'Managed event flow and on-the-day troubleshooting with the organising team.',
    ],
  },
  {
    id: 'mun-web-lead',
    role: 'Volunteer — Website Development & Deployment',
    organisation: 'Deerwalk Model United Nations',
    period: 'Mar 2024 – Apr 2024',
    icon: Code2,
    description:
      'Built and deployed the Deerwalk MUN website. Same deploy-and-debug cycle I now do for infrastructure, but on a deadline.',
    points: [
      'Led website development and deployment for the conference.',
      'Owned the site end to end: build, deployment, and fixing it when it broke.',
    ],
  },
]

export const activities: ActivityGroup[] = [
  {
    id: 'sports',
    title: 'Sports & Athletics',
    icon: Dumbbell,
    accent: 'emerald',
    summary: 'Two years of competitive basketball with Deerwalk Institute of Technology.',
    points: [
      'Vice-captain of the basketball team.',
      'Active member of the Deerwalk Institute of Technology basketball team for around two years.',
      'Team won the CSIT Cup representing Deerwalk Institute of Technology.',
      'Played in intercollege tournaments.',
    ],
  },
  {
    id: 'events',
    title: 'Event Organisation',
    icon: Trophy,
    accent: 'amber',
    summary: 'Supporting sports events including marathon and school-level competitions.',
    points: [
      'Helped lead Pathshala sports events.',
      'Involved in organising 5 km marathon events.',
      'On-site coordination and problem solving during live events.',
    ],
  },
  {
    id: 'awards',
    title: 'Highlights',
    icon: Medal,
    accent: 'cyan',
    summary: 'A couple of things worth mentioning — nothing more.',
    points: [
      'CSIT Cup — won with the Deerwalk Institute of Technology basketball team.',
      'Event Lead for Deerwalk MUN in both 2024 and 2025.',
      '2nd place in a CTF organised by the Institute of Engineering, Thapathali Campus (see achievements above).',
    ],
  },
]

/** Short "soft skills" derived from the activities above. */
export const transferableSkills: { icon: typeof MapPin; label: string; note: string }[] = [
  { icon: Users, label: 'Team coordination', note: 'From leading committees and playing as vice-captain' },
  { icon: Trophy, label: 'Event operations', note: 'From running MUN and marathon events' },
  { icon: Code2, label: 'Shipping on deadlines', note: 'From delivering the MUN website end to end' },
  { icon: Award, label: 'Consistency', note: 'From two years of regular team practice' },
]
