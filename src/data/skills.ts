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
 *  Grouped roughly the way the CV groups them, with a short note on *how* each
 *  tool is used. No progress bars and no "Python 90%" — a percentage would be
 * a made-up number.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: Cloud,
    accent: 'sky',
    description: 'AWS services, Linux administration and web servers.',
    groups: [
      {
        label: 'AWS',
        items: [
          { name: 'Amazon Web Services', note: 'EC2, S3, IAM, CloudWatch' },
          { name: 'Amazon EC2', note: 'Sizing, AMI selection, key pairs' },
          { name: 'Amazon S3', note: 'Scalable file storage integration' },
          { name: 'AWS CloudWatch', note: 'Metrics, logs, alarms' },
          { name: 'Security groups', note: 'Inbound / outbound rules' },
        ],
      },
      {
        label: 'Servers',
        items: [
          { name: 'Linux Administration', note: 'Ubuntu & Fedora servers' },
          { name: 'Apache Web Server' },
          { name: 'Nginx Web Server', note: 'Reverse proxy and load balancing' },
          { name: 'Windows' },
        ],
      },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Automation',
    icon: Terminal,
    accent: 'emerald',
    description: 'Pipelines, configuration management and version control.',
    groups: [
      {
        label: 'Pipelines',
        items: [
          { name: 'Jenkins', note: 'Self-hosted pipelines' },
          { name: 'GitHub Actions' },
          { name: 'CI/CD Pipelines', note: 'Build → test → deploy' },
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
          { name: 'Application Monitoring' },
          { name: 'Log Analysis' },
        ],
      },
    ],
  },
  {
    id: 'networking',
    title: 'Infrastructure & Networking',
    icon: Network,
    accent: 'violet',
    description: 'Connectivity, addressing, DNS and troubleshooting.',
    groups: [
      {
        label: 'Core',
        items: [
          { name: 'DNS', note: 'OpenDNS, Unbound resolver' },
          { name: 'Network Connectivity' },
          { name: 'Subnetting' },
          { name: 'Routing' },
          { name: 'TCP/IP' },
          { name: 'IPv4 / IPv6' },
        ],
      },
      {
        label: 'Operations',
        items: [
          { name: 'Infrastructure Troubleshooting' },
          { name: 'Production Support' },
          { name: 'Network monitoring' },
          { name: 'GNS3', note: 'Cisco lab topologies' },
          { name: 'Firewalls' },
          { name: 'FortiClient', note: 'VPN client' },
        ],
      },
    ],
  },
  {
    id: 'security',
    title: 'Security & DevSecOps',
    icon: ShieldCheck,
    accent: 'rose',
    description: 'Application security, testing and code analysis.',
    groups: [
      {
        label: 'AppSec',
        items: [
          { name: 'SAST', note: 'Static analysis pipelines' },
          { name: 'Semgrep', note: 'Custom security rules' },
          { name: 'DAST' },
          { name: 'Burp Suite' },
          { name: 'Web Application Security' },
          { name: 'OWASP Top 10' },
        ],
      },
      {
        label: 'Assessment',
        items: [
          { name: 'Nmap' },
          { name: 'Wireshark', note: 'Packet analysis' },
          { name: 'Scapy', note: 'Packet capture in Python' },
          { name: 'Vulnerability Testing' },
          { name: 'Bug Bounty Reporting' },
        ],
      },
    ],
  },
  {
    id: 'languages',
    title: 'Programming & Scripting',
    icon: Braces,
    accent: 'cyan',
    description: 'Languages I use to automate, analyse and build.',
    groups: [
      {
        label: 'Core',
        items: [
          { name: 'Python', note: 'Security tooling, pipelines, Flask APIs' },
          { name: 'Bash', note: 'Linux automation' },
          { name: 'SQL' },
          { name: 'JavaScript' },
        ],
      },
      {
        label: 'Web',
        items: [
          { name: 'HTML' },
          { name: 'CSS' },
        ],
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Services',
    icon: Database,
    accent: 'emerald',
    description: 'Databases and process management I run in production.',
    groups: [
      {
        label: 'Databases',
        items: [
          { name: 'PostgreSQL' },
          { name: 'SQLite', note: 'Network log storage in the IDS project' },
          { name: 'MySQL' },
          { name: 'MongoDB' },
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
  {
    id: 'frameworks',
    title: 'Frameworks & Platforms',
    icon: Server,
    accent: 'cyan',
    description: 'Application frameworks and runtimes.',
    groups: [
      {
        label: 'Frontend',
        items: [
          { name: 'Next.js' },
          { name: 'React' },
          { name: 'Flutter' },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'NestJS', note: 'ARMS-360 backend' },
          { name: 'Flask', note: 'APIs and backends' },
          { name: 'Node.js' },
        ],
      },
      {
        label: 'Interfaces',
        items: [
          { name: 'REST APIs' },
          { name: 'Dockerized applications' },
          { name: 'Linux server administration' },
        ],
      },
    ],
  },
]

/** Flat list of every named skill, used for the summary list. */
export const allSkillNames: string[] = skillCategories.flatMap((category) =>
  category.groups.flatMap((group) => group.items.map((item) => item.name)),
)
