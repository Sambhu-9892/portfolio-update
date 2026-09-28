import { useState } from 'react'
import {
  Bug,
  CheckCircle2,
  FileSearch,
  FlaskConical,
  Layers,
  Monitor as MonitorIcon,
  Radar,
  ScanSearch,
  ShieldAlert,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card, Tag } from './ui/Card'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { projectsByCategory } from '../data/projects'
import { accentStyle, type Accent } from '../lib/accent'

/* -------------------------------------------------------------------------- */
/*  Shared layout                                                             */
/* -------------------------------------------------------------------------- */

interface FocusSectionProps {
  id: string
  eyebrow: string
  title: string
  description: string
  accent: Accent
  items: { icon: LucideIcon; title: string; body: string }[]
  projectIds: string[]
}

function FocusSection({
  id,
  eyebrow,
  title,
  description,
  accent,
  items,
  projectIds,
}: FocusSectionProps) {
  const [activeId, setActiveId] = useState(projectIds[0])
  const related = [...projectsByCategory.cybersecurity, ...projectsByCategory.devops, ...projectsByCategory.cloud].filter(
    (project) => projectIds.includes(project.id),
  )
  const active = related.find((project) => project.id === activeId) ?? related[0]

  return (
    <Section id={id}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        {/* Left: narrative */}
        <div className="min-w-0">
          <SectionHeader eyebrow={eyebrow} title={title} description={description} accent={accent} />

          <ul className="mt-8 space-y-3">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={0.05 + index * 0.05}>
                <Card accent={accent} className="flex items-start gap-3.5 p-4">
                  <span
                    style={accentStyle(accent, { border: 40, background: 12 })}
                    className="grid size-9 shrink-0 place-items-center rounded-lg border"
                  >
                    <item.icon className="size-4 text-accent-color" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-mist-50">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-mist-300">{item.body}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right: interactive architecture explorer */}
        <Reveal delay={0.1} className="min-w-0">
          <Card accent={accent} className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-ink-700/70 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">Architecture</p>
                <p className="mt-1 text-sm text-mist-300">Pick a project to see how it fits together.</p>
              </div>
              <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 no-scrollbar" role="tablist" aria-label={`${title} projects`}>
                {related.map((project) => {
                  const isActive = project.id === active?.id
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(project.id)}
                      style={isActive ? accentStyle(project.accent, { border: 45, background: 12, text: 100 }) : undefined}
                      className={`shrink-0 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        isActive
                          ? 'text-accent-color'
                          : 'border-ink-600 text-mist-400 hover:border-ink-500 hover:text-mist-100'
                      }`}
                    >
                      {project.title.split(' with ')[0].split(' for ')[0]}
                    </button>
                  )
                })}
              </div>
            </div>

            {active ? (
              <div key={active.id} className="p-5">
                <div className="flex items-center gap-2.5">
                  <active.icon className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="text-sm text-mist-50">{active.title}</h3>
                </div>

                <div className="mt-4">
                  <ArchitectureDiagram
                    steps={active.architecture}
                    label={active.architectureLabel}
                    accent={active.accent}
                  />
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-ink-700/60 pt-4">
                  {active.tech.map((tech) => (
                    <li key={tech}>
                      <Tag accent={active.accent}>{tech}</Tag>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[13px] leading-relaxed text-mist-300">{active.summary}</p>

                <a
                  href="#projects"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-soft underline-offset-4 hover:underline"
                >
                  Read the full breakdown
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            ) : null}
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  05 — Cybersecurity                                                        */
/* -------------------------------------------------------------------------- */

const cybersecurityItems = [
  {
    icon: ScanSearch,
    title: 'Custom SAST with Semgrep',
    body: 'Eight-plus hand-written Semgrep rules, each mapped to an OWASP Top 10 category, producing JSON reports shaped for security audits.',
  },
  {
    icon: Radar,
    title: 'Model-driven network monitoring',
    body: 'Scapy capture → SQLite logs → Isolation Forest scoring → Flask + Next.js dashboard. Real-time event correlation over predefined security models.',
  },
  {
    icon: Bug,
    title: 'Attack simulation lab',
    body: 'A containerised OWASP Juice Shop environment behind Nginx for practising vulnerability assessment and attack simulation safely.',
  },
  {
    icon: FileSearch,
    title: 'Responsible disclosure',
    body: 'Bug bounty work through the Coinbase program and HackerOne — reconnaissance, manual testing, and write-ups with proof-of-concept and remediation steps.',
  },
]

/* -------------------------------------------------------------------------- */
/*  06 — DevOps & Cloud                                                       */
/* -------------------------------------------------------------------------- */

const devopsItems = [
  {
    icon: Layers,
    title: 'Containers and orchestration',
    body: 'Dockerfiles, Docker Compose stacks, and Kubernetes deployments with replicas and Services for load balancing — including the ARMS-360 full-stack app in production.',
  },
  {
    icon: Terminal,
    title: 'Pipelines and automation',
    body: 'A self-hosted Jenkins pipeline from GitHub push to build, test, Docker image and deploy — plus Ansible playbooks that harden Linux servers automatically.',
  },
  {
    icon: MonitorIcon,
    title: 'Environments and observability',
    body: 'QA, staging and production environments kept consistent with production config. Prometheus, Grafana and CloudWatch for metrics, dashboards and logs.',
  },
  {
    icon: CheckCircle2,
    title: 'AWS in practice',
    body: 'EC2 instances from sizing through AMI and key-pair management, S3 storage integration, security groups and the Linux administration behind them.',
  },
]

/* -------------------------------------------------------------------------- */
/*  07 — Networking                                                           */
/* -------------------------------------------------------------------------- */

const networkingItems = [
  {
    icon: Layers,
    title: 'Lab topologies',
    body: 'GNS3 networks built with Cisco C7200 routers and C3725 switches across multiple segments, with end hosts and router-to-switch links.',
  },
  {
    icon: FlaskConical,
    title: 'Configuration',
    body: 'IP addressing, subnetting, gateway setup, static and dynamic routing, TCP/IP and IPv4/IPv6 concepts.',
  },
  {
    icon: ShieldAlert,
    title: 'DNS and network security',
    body: 'Deployed an OpenDNS-based resolver for content filtering and malware protection, plus firewall rules, FortiClient VPN and Unbound DNS in the lab.',
  },
  {
    icon: Radar,
    title: 'Troubleshooting',
    body: 'Fixed connectivity issues across the Deerwalk Groups infrastructure — narrowing it down one layer at a time instead of rebooting everything.',
  },
]

/* -------------------------------------------------------------------------- */

export function Cybersecurity() {
  return (
    <FocusSection
      id="cybersecurity"
      eyebrow="05 / Cybersecurity"
      title="Security work"
      description="Two projects carry most of this: a custom SAST pipeline and a model-driven network security monitoring system. Alongside them sits a deliberately vulnerable lab for practising attacks safely, and bug bounty work through Coinbase and HackerOne."
      accent="rose"
      items={cybersecurityItems}
      projectIds={['sast-semgrep', 'network-monitoring', 'attack-simulation-lab', 'keylogger']}
    />
  )
}

export function DevOpsCloud() {
  return (
    <FocusSection
      id="devops-cloud"
      eyebrow="06 / DevOps & Cloud"
      title="Infrastructure and the cloud"
      description="Containers, Kubernetes, pipelines, monitoring and AWS — learned by deploying things and then dealing with what breaks. Currently doing this full time at Deerwalk Groups."
      accent="emerald"
      items={devopsItems}
      projectIds={['k8s-monitoring', 'jenkins-cicd', 'k8s-load-balancing', 'docker-large-app', 'server-hardening', 'aws-infrastructure']}
    />
  )
}

export function Networking() {
  return (
    <FocusSection
      id="networking"
      eyebrow="07 / Networking"
      title="Networks and troubleshooting"
      description="GNS3 lab work with real routing and switching concepts, plus day-to-day network troubleshooting and DNS security on live infrastructure."
      accent="violet"
      items={networkingItems}
      projectIds={['network-monitoring', 'attack-simulation-lab', 'k8s-load-balancing']}
    />
  )
}
