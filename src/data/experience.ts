import { Activity, Briefcase, Bug, Crosshair, GraduationCap, Network, Server, Shield } from 'lucide-react'
import type { ExperienceEntry } from './types'

/**
 * Experience timeline — taken directly from the CV.
 * Facts only: no invented employers, titles or metrics.
 */
export const experience: ExperienceEntry[] = [
  {
    id: 'deerwalk-devops-it',
    role: 'DevOps & IT Intern',
    organisation: 'Deerwalk Groups',
    location: 'Kathmandu, Nepal',
    period: 'Nov 2024 – Present',
    type: 'work',
    summary:
      'Internal infrastructure work: containerising in-house applications, standing up and maintaining test environments, provisioning AWS resources and keeping production services healthy.',
    responsibilities: [
      'Dockerised the in-house applications for better resource utilisation.',
      'Set up and maintained QA, staging and production environments consistent with production configuration.',
      'Containerised and deployed the full-stack ARMS-360 application — Next.js frontend, NestJS backend, PostgreSQL and Redis — using Docker Compose.',
      'Created and managed Amazon EC2 instances: sizing, AMI selection and key-pair management.',
      'Integrated an Amazon S3 bucket into an in-house application for scalable file storage.',
      'Installed an OpenDNS-based DNS service for content filtering, malware protection and network security.',
      'Fixed network connectivity issues across the Deerwalk Groups infrastructure.',
      'Configured PM2 processes so backend services survive restarts, and monitored application health and runtime logs on a production Ubuntu server.',
      'Assisted with production and infrastructure issue resolution, prioritising troubleshooting and service restoration.',
      'Contributed to identifying a critical file-upload vulnerability in an in-house application that had been used as a backdoor.',
    ],
    tech: ['Docker', 'Docker Compose', 'AWS EC2', 'AWS S3', 'Linux', 'PM2', 'PostgreSQL', 'Redis', 'Next.js', 'NestJS'],
  },
  {
    id: 'coinbase-bug-bounty',
    role: 'Bug Bounty Researcher',
    organisation: 'Coinbase Bug Bounty Program',
    period: 'Jan 2025 – Present',
    type: 'work',
    summary:
      'Responsible disclosure through a public bug bounty program — reconnaissance, manual testing and writing up confirmed findings.',
    responsibilities: [
      'Report security vulnerabilities responsibly through the Coinbase bug bounty program.',
      'Independently discovered confirmed vulnerabilities during structured reconnaissance and manual testing.',
      'Documented proof-of-concept, impact assessment and remediation recommendations.',
    ],
    tech: ['Bug Bounty', 'Web Application Security', 'Reconnaissance', 'Reporting'],
  },
  {
    id: 'private-pentest',
    role: 'Penetration Testing (Private Work)',
    organisation: 'Client engagement — New Zealand',
    period: 'April 2026 – Present',
    type: 'work',
    summary:
      'Grey-box security testing for a company based in New Zealand, working with knowledge of the application alongside standard testing techniques.',
    responsibilities: [
      'Led grey-box testing engagements.',
      'Combined application knowledge with structured testing to identify weaknesses.',
      'Reported findings with reproduction steps and remediation guidance.',
    ],
    tech: ['Penetration Testing', 'Grey-Box Testing', 'Vulnerability Assessment'],
  },
  {
    id: 'security-projects',
    role: 'Security Project Work',
    organisation: 'Academic & self-directed',
    period: 'Ongoing',
    type: 'project',
    summary:
      'Security-focused projects: a custom Semgrep SAST pipeline, a model-driven network security monitoring system, an attack simulation lab and automated Linux hardening.',
    responsibilities: [
      'Built a Semgrep SAST pipeline with 8+ custom rules mapped to OWASP Top 10 and JSON reporting for audits.',
      'Developed a model-driven network security monitoring system using Scapy, SQLite, Flask and Next.js.',
      'Deployed a containerised attack simulation lab with Docker, Nginx and OWASP Juice Shop.',
      'Automated Linux server hardening with Ansible playbooks — CIS-inspired practices, firewall configuration, SSH hardening.',
      'Tested ~300 endpoints of a Django application during a CTF and reported roughly 10 vulnerabilities in a sandboxed production build.',
    ],
    tech: ['Semgrep', 'Scapy', 'Flask', 'Next.js', 'Docker', 'Ansible', 'OWASP Juice Shop'],
  },
  {
    id: 'cloud-devops-projects',
    role: 'Cloud & DevOps Project Work',
    organisation: 'Academic & self-directed',
    period: 'Ongoing',
    type: 'project',
    summary:
      'Kubernetes deployments with Prometheus and Grafana monitoring, a Jenkins CI/CD pipeline, load balancing with Kubernetes Services, and Amazon S3 integration.',
    responsibilities: [
      'Deployed containerised applications to a Kubernetes cluster with Prometheus and Grafana monitoring.',
      'Built end-to-end Jenkins pipeline: GitHub push → build/test → Docker image → deploy.',
      'Implemented load balancing with Kubernetes Services and replicas.',
      'Integrated Amazon S3 into an in-house application for scalable file storage.',
    ],
    tech: ['Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'Jenkins', 'AWS'],
  },
  {
    id: 'network-lab-work',
    role: 'Networking Lab & Troubleshooting',
    organisation: 'Coursework & lab environments',
    period: 'BCCS coursework',
    type: 'project',
    summary:
      'Built and troubleshot virtual network topologies, and diagnosed real connectivity and DNS problems across an office network.',
    responsibilities: [
      'Built GNS3 topologies with Cisco C7200 routers and C3725 switches.',
      'Connected routers to switches and multiple network segments with end hosts.',
      'Configured IP addressing, subnetting, gateway settings and static/dynamic routing.',
      'Deployed OpenDNS for content filtering, malware protection and network security.',
      'Resolved network connectivity issues across the organisation’s infrastructure.',
    ],
    tech: ['GNS3', 'Cisco IOS', 'TCP/IP', 'DNS', 'OpenDNS', 'Subnetting'],
  },
  {
    id: 'mun-web',
    role: 'Volunteer — Website Development & Deployment',
    organisation: 'Deerwalk Model United Nations',
    location: 'Kathmandu, Nepal',
    period: 'Mar 2024 – Apr 2024',
    type: 'activity',
    summary:
      'Built and deployed the website for Deerwalk MUN — the same deploy-and-debug cycle I now do for infrastructure.',
    responsibilities: [
      'Led website development and deployment for Deerwalk MUN.',
      'Served as Event Lead for Deerwalk MUN 2024 and 2025.',
    ],
    tech: ['Web development', 'Deployment', 'Event leadership'],
  },
]

/** Quick facts shown as stat tiles next to the timeline. */
export const focusAreas: { label: string; value: string; icon: typeof Briefcase }[] = [
  { label: 'Current role', value: 'DevOps & IT Intern', icon: Briefcase },
  { label: 'At', value: 'Deerwalk Groups', icon: Briefcase },
  { label: 'Bug bounty', value: 'Coinbase · HackerOne', icon: Bug },
  { label: 'Pentest', value: 'Grey-box, New Zealand', icon: Crosshair },
  { label: 'Focus', value: 'Security · DevOps · Cloud', icon: Shield },
  { label: 'Academic', value: 'CSIT · 6th semester', icon: GraduationCap },
  { label: 'Lab work', value: 'GNS3 · Kubernetes · AWS', icon: Network },
  { label: 'Servers', value: 'Linux · PM2 · Apache', icon: Server },
  { label: 'Interests', value: 'Red Teaming · DevSecOps', icon: Activity },
]
