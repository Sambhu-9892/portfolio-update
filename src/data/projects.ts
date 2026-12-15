import {
  Bug,
  Container,
  GitBranch,
  Keyboard,
  Radar,
  ScanSearch,
  Scale,
  Server,
  Shield,
  Terminal,
  Workflow,
} from 'lucide-react'
import { projectLinks } from '../config'
import type { Project, ProjectLinks } from './types'

/**
 * ============================================================================
 *  PROJECTS  —  add, edit or remove entries here
 * ============================================================================
 *
 *  `links` is intentionally empty everywhere. Fill in `repoUrl` / `demoUrl`
 *  with real URLs and the matching button appears automatically on the card.
 *  While a link is empty the button is not rendered at all — nothing is
 *  invented and no dead `#` links are shown.
 */

export const projects: Project[] = [
  /* -------------------------------------------------- This very website -- */
  {
    id: 'terminal-portfolio',
    title: 'Terminal Portfolio',
    summary:
      'This site: an interactive terminal-style portfolio built as a simulated Linux workstation, where every command is a real, working navigation path.',
    category: 'devops',
    kind: 'Web application',
    status: 'This site',
    icon: Terminal,
    accent: 'cyan',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide React', 'GitHub Actions'],
    problem:
      'Most developer portfolios are a scrolling page of badges. I wanted something that shows how I think about tools: a small command interpreter, a clean state model, and no backend at all.',
    solution:
      'A terminal window that parses input, resolves commands and aliases, keeps session history, completes with Tab, and prints structured output. The same commands drive the floating dock, so the shell and the navigation can never disagree. Panels are lazy-loaded, the shell never spawns a process, and the build deploys to GitHub Pages from a workflow.',
    architectureLabel: 'How the shell works',
    architecture: [
      { label: 'TerminalInput', note: 'Keyboard, history, Tab completion' },
      { label: 'commandParser', note: 'Tokenise + validate input' },
      { label: 'terminalCommands', note: 'Command implementations' },
      { label: 'useTerminal', note: 'Entries + session state' },
      { label: 'TerminalOutput', note: 'Tone-coloured output' },
      { label: 'SectionOverlay', note: 'Matching visual panel', accent: true },
    ],
    highlights: [
      'Real command parser with aliases, argument handling and typed output tokens.',
      'Command history with ↑ / ↓ navigation, Tab completion and Ctrl+L to clear.',
      'The floating dock dispatches the same commands as the keyboard, so both stay in sync.',
      'Static build with relative asset paths, so it works at a repository subpath.',
      'Deployed to GitHub Pages by GitHub Actions on every push to main.',
    ],
    scopeNote:
      'A portfolio front-end. The shell is an interpreter over a fixed command table — it is not a sandbox and it does not run shell commands.',
    links: {},
    featured: true,
  },

  /* ---------------------------------------------------------------- SAST -- */
  {
    id: 'sast-semgrep',
    title: 'Custom SAST Pipeline with Semgrep',
    summary:
      'A static analysis pipeline that scans source code with custom Semgrep rules, maps every finding to OWASP Top 10, and emits JSON reports for security audits.',
    category: 'cybersecurity',
    kind: 'Security tooling',
    status: 'Ongoing',
    icon: ScanSearch,
    accent: 'rose',
    tech: ['Semgrep', 'Python', 'Node.js', 'JSON', 'OWASP Top 10', 'SAST'],
    problem:
      'Off-the-shelf linters only cover patterns someone else thought of. I wanted a repeatable way to enforce the security rules I care about, on every push, with output that another tool could consume.',
    solution:
      'I designed and implemented a static code analysis pipeline built on Semgrep. It runs against a deliberately vulnerable Node.js application, uses 8+ custom rules I wrote, annotates each rule with the OWASP Top 10 category it maps to, and produces a JSON report shaped for security auditing.',
    architectureLabel: 'Static analysis workflow',
    architecture: [
      { label: 'GitHub', note: 'Repository / source code' },
      { label: 'Jenkins / CI', note: 'Triggered on push' },
      { label: 'Semgrep', note: 'Static application security testing' },
      { label: 'Custom Rules', note: '8+ hand-written rules' },
      { label: 'OWASP Mapping', note: 'Rule → OWASP Top 10 category' },
      { label: 'JSON Report', note: 'Security audit output', accent: true },
    ],
    highlights: [
      'Authored 8+ custom Semgrep rules covering injection-style and unsafe coding patterns.',
      'Mapped every rule to the OWASP Top 10 category it relates to.',
      'Emits JSON reports so findings can be archived, diffed and reviewed in an audit.',
      'Built and tested against an intentionally vulnerable Node.js application to confirm the rules actually fire.',
      'Python-based orchestration around the Semgrep CLI to keep runs reproducible.',
    ],
    scopeNote:
      'A self-built lab and portfolio pipeline — a static analysis aid for code review, not a certified scanner and not a replacement for manual review.',
    links: {},
    featured: true,
  },

  /* --------------------------------------------------------- Network IDS --- */
  {
    id: 'network-monitoring',
    title: 'Model Driven Network Security Monitoring System',
    summary:
      'A model-driven monitoring system that captures network information, stores it, correlates events in real time, and analyses traffic for threats using predefined security models.',
    category: 'cybersecurity',
    kind: 'Machine learning',
    status: 'Academic',
    icon: Radar,
    accent: 'cyan',
    tech: ['Scapy', 'Isolation Forest', 'Flask', 'Next.js', 'SQLite', 'Pandas', 'NumPy', 'Scikit-learn', 'Joblib'],
    problem:
      'Signature-based rules only catch traffic that is already known to be bad. I wanted to explore whether a model trained on normal behaviour could flag unusual activity, and to build the whole path from packet capture to a readable report.',
    solution:
      'Scapy captures and analyses network information, features are extracted and logged into SQLite, an Isolation Forest scores each record for anomalousness, and a Flask + Next.js application presents the results as normal or anomalous traffic.',
    architectureLabel: 'Detection pipeline',
    architecture: [
      { label: 'Network Traffic', note: 'Live capture' },
      { label: 'Scapy', note: 'Capture & log collection' },
      { label: 'Feature Extraction', note: 'Per-record features' },
      { label: 'SQLite', note: 'Network log storage' },
      { label: 'Isolation Forest', note: 'Anomaly score', accent: true },
      { label: 'Normal / Anomalous', note: 'Classification' },
      { label: 'Dashboard & Report', note: 'Flask API + Next.js UI' },
    ],
    highlights: [
      'Developed the system around predefined security models with real-time event correlation.',
      'Packet-level capture and log collection with Scapy.',
      'Feature extraction feeding a persistent SQLite log of network records.',
      'Isolation Forest (scikit-learn) for unsupervised anomaly scoring — no labelled attack data needed.',
      'Trained model persisted with Joblib so scores stay consistent between runs.',
      'Python data pipeline with Pandas and NumPy; Next.js application layer on a Flask backend.',
    ],
    scopeNote:
      'An academic learning project. It is a machine-learning anomaly detection prototype — not a production-grade IDS, and not deployed as a real-time inline sensor.',
    links: {},
    featured: true,
  },

  /* ---------------------------------------------------------------- K8s ---- */
  {
    id: 'k8s-monitoring',
    title: 'Kubernetes Application Deployment with Monitoring',
    summary:
      'Containerised applications deployed to a Kubernetes cluster with Prometheus metrics collection and Grafana dashboards for cluster performance, resource usage, container health and system metrics.',
    category: 'devops',
    kind: 'Infrastructure',
    status: 'Lab environment',
    icon: Workflow,
    accent: 'sky',
    tech: ['Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Linux'],
    problem:
      'Once an app runs in a container you still need to know whether it is healthy, whether it is being rescheduled, and where the resources are going. I wanted a deployment I could actually observe.',
    solution:
      'I wrote Dockerfiles, deployed the application to a configured Kubernetes cluster with replicas, then wired Prometheus to scrape metrics and Grafana to visualise cluster performance, resource usage and container health.',
    architectureLabel: 'Deploy and observe',
    architecture: [
      { label: 'GitHub', note: 'Source' },
      { label: 'Docker', note: 'Dockerfile → image' },
      { label: 'Kubernetes', note: 'Deployment, replicas, Services' },
      { label: 'Pods', note: 'Container health' },
      { label: 'Prometheus', note: 'Metrics collection' },
      { label: 'Grafana', note: 'Dashboards', accent: true },
    ],
    highlights: [
      'Authored Dockerfiles and containerised the application.',
      'Configured a Kubernetes cluster and deployed the app with replicas for availability.',
      'Worked with load-balancing concepts in front of the workload.',
      'Prometheus scraping application and infrastructure metrics.',
      'Grafana dashboards for cluster performance, resource usage, container health and system metrics.',
    ],
    scopeNote:
      'Built and demonstrated in a lab cluster on my own infrastructure — not a multi-node production platform.',
    links: {},
    featured: true,
  },

  /* ------------------------------------------------------------ Jenkins --- */
  {
    id: 'jenkins-cicd',
    title: 'Automated CI/CD Pipeline with Jenkins',
    summary:
      'An end-to-end pipeline in a self-hosted home lab: a GitHub push triggers Jenkins, which builds and tests the code, produces a Docker image, and deploys it consistently across environments.',
    category: 'devops',
    kind: 'Automation',
    status: 'Home lab',
    icon: GitBranch,
    accent: 'emerald',
    tech: ['Jenkins', 'GitHub', 'Docker', 'Linux', 'Bash', 'Git'],
    problem:
      'I wanted to stop deploying by SSH-ing into a server and running commands by hand, and instead make every change go through the same reproducible steps.',
    solution:
      'A Jenkins pipeline on a self-hosted machine, integrated with a GitHub repository so pipeline execution triggers automatically when the code is updated. Docker containerises the application for consistent deployment across environments.',
    architectureLabel: 'Pipeline flow',
    architecture: [
      { label: 'GitHub', note: 'Update triggers pipeline' },
      { label: 'Jenkins', note: 'Self-hosted runner' },
      { label: 'Build & Test', note: 'Bash steps' },
      { label: 'Docker Image', note: 'Containerised build', accent: true },
      { label: 'Deployment', note: 'Consistent across environments' },
    ],
    highlights: [
      'Self-hosted Jenkins on a Linux machine, not a SaaS pipeline service.',
      'GitHub integration triggers the pipeline automatically when code is updated.',
      'Build and test stages scripted in Bash inside the pipeline.',
      'Produces a Docker image as the deployable artefact.',
      'Deployment stage runs the container on the target host.',
    ],
    scopeNote:
      'A home-lab pipeline for learning the mechanics. Production pipelines would add secret management, image registries, test gating and rollback.',
    links: {},
    featured: true,
  },

  /* ------------------------------------------------- Attack simulation ----- */
  {
    id: 'attack-simulation-lab',
    title: 'Attack Simulation Lab (Docker, Nginx, Juice Shop)',
    summary:
      'A containerised attack simulation environment built for practice — running OWASP Juice Shop behind Nginx so I can test web vulnerabilities, attempt attack scenarios and learn assessment technique safely.',
    category: 'cybersecurity',
    kind: 'Security lab',
    status: 'Practice environment',
    icon: Bug,
    accent: 'amber',
    tech: ['Docker', 'Nginx', 'OWASP Juice Shop', 'Burp Suite', 'Web Application Security'],
    problem:
      'Testing attack techniques against sites I do not own is not an option, and learning from a write-up alone is limited. I wanted a deliberately vulnerable target I could attack as often as I liked.',
    solution:
      'A containerised lab with Nginx as the front door and OWASP Juice Shop — a purposely vulnerable application — behind it, giving a realistic, isolated target for vulnerability assessment and attack simulation.',
    architectureLabel: 'Lab environment',
    architecture: [
      { label: 'Browser / Burp Suite', note: 'Test client' },
      { label: 'Nginx', note: 'Reverse proxy' },
      { label: 'OWASP Juice Shop', note: 'Deliberately vulnerable app' },
      { label: 'Docker Network', note: 'Isolated environment' },
      { label: 'Findings & Assessment', note: 'Documented results', accent: true },
    ],
    highlights: [
      'Deployed an intentionally vulnerable web application as a safe practice target.',
      'Nginx in front of the app so requests, headers and logging could be inspected.',
      'Practised vulnerability assessment and attack simulation workflows end to end.',
      'Complemented the Semgrep work by testing the same vulnerability classes at runtime.',
    ],
    scopeNote:
      'A deliberately vulnerable training environment I run locally. Nothing here is pointed at a system I do not own or have written permission to test.',
    links: {},
  },

  /* ------------------------------------------------ Server hardening ------- */
  {
    id: 'server-hardening',
    title: 'Linux Server Hardening Automation',
    summary:
      'Ansible playbooks that apply CIS-inspired hardening to Linux servers — firewall configuration, SSH hardening and intrusion prevention — instead of repeating the same commands on every host.',
    category: 'devops',
    kind: 'Automation',
    status: 'Completed',
    icon: Shield,
    accent: 'emerald',
    tech: ['Ansible', 'Linux', 'SSH', 'Firewalls', 'Security automation'],
    problem:
      'Hardening a server means the same list of changes on every machine, done by hand, where one missed step is a real gap. Doing it manually is slow and inconsistent.',
    solution:
      'I automated the hardening baseline with Ansible playbooks implementing CIS-inspired security practices: firewall configuration, SSH hardening and intrusion prevention measures applied repeatably across hosts.',
    architectureLabel: 'Hardening flow',
    architecture: [
      { label: 'Ansible Control Node', note: 'Playbooks' },
      { label: 'Firewall Rules', note: 'Allowed services only' },
      { label: 'SSH Hardening', note: 'Reduced attack surface' },
      { label: 'Intrusion Prevention', note: 'Detection + blocking' },
      { label: 'Hardened Host', note: 'Repeatable baseline', accent: true },
    ],
    highlights: [
      'Automated Linux server hardening using Ansible playbooks.',
      'Implemented CIS-inspired security practices as a repeatable baseline.',
      'Firewall configuration and SSH hardening handled declaratively.',
      'Added intrusion prevention measures to the same playbooks.',
      'Idempotent by design — the playbooks can be re-applied safely.',
    ],
    scopeNote:
      'Built against a CIS-inspired baseline rather than a fully certified benchmark, and verified on lab machines rather than a production fleet.',
    links: {},
  },

  /* ------------------------------------------------------------ Docker ---- */
  {
    id: 'docker-large-app',
    title: 'Dockerization of In-House Applications (ARMS-360)',
    summary:
      'Containerising a large application in production — a full-stack Next.js, NestJS, PostgreSQL and Redis stack running as multiple containers and serving around 300+ active users across Nepal.',
    category: 'devops',
    kind: 'Production support',
    icon: Container,
    accent: 'violet',
    tech: ['Docker', 'Docker Compose', 'Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Linux'],
    problem:
      'A large application is harder to reason about when everything shares one host environment. Containerising it isolates services so each can be updated or restarted without taking the rest down.',
    solution:
      'I containerised the in-house applications — including the full-stack ARMS-360 application with a Next.js frontend, NestJS backend, PostgreSQL and Redis, orchestrated with Docker Compose — and support it in production.',
    architectureLabel: 'Container layout',
    architecture: [
      { label: 'Client Requests', note: 'Users across Nepal' },
      { label: 'Reverse Proxy', note: 'Entry point on host' },
      { label: 'ARMS-360 Containers', note: 'Next.js · NestJS' },
      { label: 'Data Services', note: 'PostgreSQL · Redis' },
      { label: 'Linux Host', note: 'Production server' },
    ],
    highlights: [
      'Dockerised the in-house applications for better resource utilisation.',
      'Full-stack ARMS-360 deployment: Next.js frontend, NestJS backend, PostgreSQL and Redis via Docker Compose.',
      'Service isolation so components can be updated or restarted independently.',
      'Production support for a deployment with approximately 300+ active users across Nepal, running around four containers.',
      'Environment management, logging and day-to-day container troubleshooting.',
    ],
    scopeNote:
      'The application belongs to the organisation I work for; this entry describes the containerisation and production support I contributed to.',
    links: {},
  },

  /* ----------------------------------------------------------- K8s LB ----- */
  {
    id: 'k8s-load-balancing',
    title: 'Kubernetes Load Balancing',
    summary:
      'Deploying an application to Kubernetes with replicas behind a Service, so traffic is distributed across pods and availability survives a pod going down.',
    category: 'devops',
    kind: 'Orchestration',
    icon: Scale,
    accent: 'sky',
    tech: ['Kubernetes', 'Docker', 'Linux'],
    problem:
      'A single pod is a single point of failure and a bottleneck. I wanted to see how Kubernetes changes that with replicas and Services.',
    solution:
      'A deployment running multiple replicas behind a Kubernetes Service, so the Service load-balances traffic across healthy pods and traffic shifts away from a pod that fails.',
    architectureLabel: 'Traffic distribution',
    architecture: [
      { label: 'Client', note: 'Incoming request' },
      { label: 'Kubernetes Service', note: 'Stable endpoint + load balancing' },
      { label: 'Pod 1 · Replica', note: 'Docker container' },
      { label: 'Pod 2 · Replica', note: 'Docker container' },
      { label: 'Pod N · Replica', note: 'Docker container' },
    ],
    highlights: [
      'Kubernetes Services used as a stable front-end for the workload.',
      'Multiple replicas of the application running as containers.',
      'Traffic distributed across pods rather than hitting one instance directly.',
      'Improved availability — a failing pod no longer takes the application offline.',
      'Container orchestration handled through standard Kubernetes manifests.',
    ],
    scopeNote: 'Lab-scale Kubernetes setup, used to understand the mechanics of Services and replicas.',
    links: {},
  },

  /* ------------------------------------------------------------- AWS EC2 -- */
  {
    id: 'aws-infrastructure',
    title: 'AWS Infrastructure & Server Operations',
    summary:
      'Day-to-day AWS work: provisioning EC2 instances end to end, integrating S3 storage into an in-house application, and administering the Linux servers behind them.',
    category: 'cloud',
    kind: 'Cloud operations',
    icon: Server,
    accent: 'sky',
    tech: ['AWS', 'Amazon EC2', 'Amazon S3', 'AWS IAM', 'CloudWatch', 'Linux', 'PM2'],
    problem:
      'Cloud instances are easy to create and easy to leave half-configured. The real work is getting the sizing, permissions and server configuration right, then keeping it healthy.',
    solution:
      'I create and manage EC2 instances — sizing, AMI selection and key-pair management — attach S3 storage where the application needs it, and administer the Linux hosts with PM2-managed services and log monitoring.',
    architectureLabel: 'Cloud service flow',
    architecture: [
      { label: 'Application', note: 'In-house app' },
      { label: 'AWS Credentials', note: 'IAM / key pairs' },
      { label: 'Amazon EC2', note: 'Instance + AMI + key pair' },
      { label: 'Linux Host', note: 'PM2 services, logs' },
      { label: 'Amazon S3', note: 'Scalable file storage', accent: true },
    ],
    highlights: [
      'Created and managed Amazon EC2 instances: sizing, AMI selection and key-pair management.',
      'Integrated an Amazon S3 bucket into an in-house application for scalable file storage.',
      'Configured bucket permissions and object access for the application.',
      'Administered production Ubuntu servers with PM2 process management and runtime log monitoring.',
      'Managed security groups, inbound/outbound rules and network security policy.',
      'Used CloudWatch for metrics and log monitoring of cloud workloads.',
    ],
    scopeNote:
      'Practical infrastructure and troubleshooting work — provisioning and operating real services, not designing a full multi-account cloud architecture.',
    links: {},
  },

  /* ----------------------------------------------------------- Keylogger -- */
  {
    id: 'keylogger',
    title: 'Keylogger (Python Security Study)',
    summary:
      'A keyboard listener built with Python and pynput that records keystrokes to a text file — a study of how input capture works so I understand the behaviour from the defender’s side.',
    category: 'cybersecurity',
    kind: 'Study project',
    icon: Keyboard,
    accent: 'rose',
    tech: ['Python', 'pynput', 'OS fundamentals'],
    problem:
      'Keyloggers are discussed constantly but rarely built. I wanted to see the actual mechanics — listener, logging, storage — so that I recognise the behaviour and the artefacts it leaves behind.',
    solution:
      'A small Python program using the pynput library to listen for keyboard events and write the captured input to a text file, giving me hands-on understanding of input-capture techniques and their defensive signatures.',
    architectureLabel: 'Capture flow',
    architecture: [
      { label: 'Keyboard Events', note: 'pynput listener' },
      { label: 'Keystroke Capture', note: 'Listener callback' },
      { label: 'Data Logging', note: 'Buffered writes' },
      { label: 'Text File Storage', note: 'Captured input', accent: true },
    ],
    highlights: [
      'Keyboard listener implemented with Python’s pynput library.',
      'Keystrokes captured through listener callbacks.',
      'Data logging with buffered writes to a text file.',
      'Built purely as a defensive-awareness study.',
    ],
    scopeNote:
      'A local study project run only on my own machine. It has no remote exfiltration, no persistence and no stealth — and it exists to understand what such malware does, not to deploy it.',
    links: {},
  },
]

/* -------------------------------------------------------------------------- */
/*  Link lookup — merges per-project links configured in src/config.ts         */
/* -------------------------------------------------------------------------- */

/**
 * Links configured centrally in `src/config.ts` (see `projectLinks` there)
 * are merged over each project's inline `links`. Keeping real URLs in one
 * place means you never have to hunt through this file to find them.
 */
const overrides: Record<string, ProjectLinks> = projectLinks

/** Resolved links for a project (never null, always safe to spread). */
export function getProjectLinks(project: Project): ProjectLinks {
  return { ...project.links, ...(overrides[project.id] ?? {}) }
}

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}

export const projectsByCategory = {
  cybersecurity: projects.filter((project) => project.category === 'cybersecurity'),
  devops: projects.filter((project) => project.category === 'devops'),
  cloud: projects.filter((project) => project.category === 'cloud'),
  networking: projects.filter((project) => project.category === 'networking'),
} as const

export const featuredProjects = projects.filter((project) => project.featured)
