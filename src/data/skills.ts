import {
  Boxes,
  Braces,
  Cloud,
  Database,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import type { SkillCategory } from './types'

/**
 * ============================================================================
 *  SKILLS  —  categorised, no invented percentages
 * ============================================================================
 *
 *  Ordered the way the portfolio talks about them: languages, then frameworks,
 *  then the cloud/DevOps stack, then networking, then security. Each item can
 *  carry a short note on *how* the tool is used — no progress bars and no
 *  "Python 90%", because a percentage would be a made-up number.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: Braces,
    accent: 'cyan',
    description: 'Languages I use to automate, analyse and build.',
    groups: [
      {
        label: 'Core',
        items: [
          { name: 'Python', note: 'Security tooling, pipelines, Flask APIs' },
          { name: 'JavaScript', note: 'Application and automation scripts' },
          { name: 'TypeScript', note: 'Typed frontends' },
          { name: 'Bash', note: 'Linux automation and pipelines' },
          { name: 'SQL', note: 'Queries against MySQL, PostgreSQL, SQLite' },
        ],
      },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Tools',
    icon: Server,
    accent: 'cyan',
    description: 'Application frameworks, runtimes and interfaces.',
    groups: [
      {
        label: 'Frontend',
        items: [
          { name: 'React' },
          { name: 'Next.js' },
          { name: 'TypeScript' },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'Node.js' },
          { name: 'Flask', note: 'APIs and backends' },
          { name: 'Express.js' },
          { name: 'NestJS', note: 'ARMS-360 backend' },
          { name: 'REST APIs' },
        ],
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    icon: Cloud,
    accent: 'sky',
    description: 'AWS services and Linux administration.',
    groups: [
      {
        label: 'AWS',
        items: [
          { name: 'Amazon EC2', note: 'Sizing, AMI selection, key pairs' },
          { name: 'Amazon S3', note: 'Scalable file storage integration' },
          { name: 'AWS IAM', note: 'Credentials and permissions' },
          { name: 'AWS CloudWatch', note: 'Metrics, logs, alarms' },
          { name: 'Security groups', note: 'Inbound / outbound rules' },
        ],
      },
      {
        label: 'Servers',
        items: [
          { name: 'Linux', note: 'Ubuntu and Fedora administration' },
          { name: 'Apache Web Server' },
          { name: 'Nginx Web Server', note: 'Reverse proxy and load balancing' },
          { name: 'PM2', note: 'Node.js process management' },
        ],
      },
    ],
  },
  {
    id: 'cicd',
    title: 'DevOps & CI/CD',
    icon: Terminal,
    accent: 'emerald',
    description: 'Pipelines, configuration management and version control.',
    groups: [
      {
        label: 'Pipelines',
        items: [
          { name: 'CI/CD', note: 'Build → test → deploy' },
          { name: 'Jenkins', note: 'Self-hosted pipelines' },
          { name: 'GitHub Actions' },
        ],
      },
      {
        label: 'Automation',
        items: [
          { name: 'Ansible', note: 'Linux hardening playbooks' },
          { name: 'Bash', note: 'Linux automation and scripts' },
          { name: 'Git', note: 'Version control' },
          { name: 'GitHub' },
        ],
      },
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    icon: Boxes,
    accent: 'sky',
    description: 'Packaging applications and running them at scale.',
    groups: [
      {
        label: 'Containers',
        items: [
          { name: 'Docker', note: 'Dockerfiles, images, logs' },
          { name: 'Docker Compose', note: 'Multi-service stacks' },
        ],
      },
      {
        label: 'Orchestration',
        items: [
          { name: 'Kubernetes', note: 'Deployments, replicas, Services' },
        ],
      },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Observability',
    icon: Monitor,
    accent: 'amber',
    description: 'Metrics, dashboards, logs and health checks.',
    groups: [
      {
        label: 'Stack',
        items: [
          { name: 'Prometheus', note: 'Metrics collection and scraping' },
          { name: 'Grafana', note: 'Dashboards and visualisation' },
          { name: 'Application monitoring' },
          { name: 'Log analysis' },
        ],
      },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: Network,
    accent: 'violet',
    description: 'Connectivity, addressing, DNS and troubleshooting.',
    groups: [
      {
        label: 'Core',
        items: [
          { name: 'Computer networking' },
          { name: 'TCP/IP' },
          { name: 'IPv4 / IPv6' },
          { name: 'Subnetting' },
          { name: 'Routing', note: 'Static and dynamic' },
          { name: 'DNS', note: 'OpenDNS, Unbound resolver' },
          { name: 'Firewalls' },
        ],
      },
      {
        label: 'Operations',
        items: [
          { name: 'Network troubleshooting' },
          { name: 'Infrastructure support' },
          { name: 'Network monitoring' },
          { name: 'GNS3', note: 'Cisco lab topologies' },
          { name: 'FortiClient', note: 'VPN client' },
        ],
      },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    icon: ShieldCheck,
    accent: 'rose',
    description: 'Offensive security, application security and detection.',
    groups: [
      {
        label: 'Application security',
        items: [
          { name: 'OWASP Top 10' },
          { name: 'Semgrep', note: 'Custom static analysis rules' },
          { name: 'Burp Suite', note: 'Intercepting proxy' },
          { name: 'SAST', note: 'Static analysis pipelines' },
          { name: 'DAST' },
        ],
      },
      {
        label: 'Assessment & detection',
        items: [
          { name: 'Scapy', note: 'Packet capture and analysis' },
          { name: 'Vulnerability assessment' },
          { name: 'Intrusion detection systems' },
          { name: 'Isolation Forest', note: 'Anomaly detection' },
          { name: 'Nmap' },
          { name: 'Wireshark', note: 'Packet analysis' },
        ],
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    accent: 'emerald',
    description: 'Databases I query and services I keep running.',
    groups: [
      {
        label: 'Databases',
        items: [
          { name: 'PostgreSQL' },
          { name: 'MySQL' },
          { name: 'MongoDB' },
          { name: 'SQLite', note: 'Network log storage in the IDS project' },
        ],
      },
      {
        label: 'Services',
        items: [
          { name: 'Redis' },
          { name: 'PM2', note: 'Node.js process management' },
        ],
      },
    ],
  },
]

/** Flat list of every named skill, used for the `skills` summary. */
export const allSkillNames: string[] = [
  ...new Set(
    skillCategories.flatMap((category) =>
      category.groups.flatMap((group) => group.items.map((item) => item.name)),
    ),
  ),
]
