import { BookOpen, Compass, Cpu, MapPin, Server, ShieldCheck, Waypoints } from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card, Tag } from './ui/Card'
import { location, primaryEducation } from '../config'
import { accentStyle } from '../lib/accent'

const pillars = [
  {
    icon: ShieldCheck,
    accent: 'rose' as const,
    title: 'Security, not just checkbox security',
    body: 'Custom Semgrep rules, an attack simulation lab, bug bounty reports — I want to understand the weakness, not just silence the alert.',
  },
  {
    icon: Server,
    accent: 'emerald' as const,
    title: 'Infrastructure that holds',
    body: 'Docker, Kubernetes, CI/CD, Ansible and monitoring. Deploying is the easy part; knowing why it stopped working at 2am is the useful part.',
  },
  {
    icon: Waypoints,
    accent: 'violet' as const,
    title: 'Networks, end to end',
    body: 'GNS3 topologies with Cisco routers, an OpenDNS resolver deployed for real, and connectivity problems across a live office network.',
  },
  {
    icon: Compass,
    accent: 'sky' as const,
    title: 'Still learning, deliberately',
    body: 'Red teaming, cloud security and DevSecOps are next. I learn best by building a small thing, then breaking it on purpose.',
  },
]

const facts = [
  { icon: Cpu, label: 'Currently', value: 'DevOps & IT Intern at Deerwalk Groups' },
  { icon: ShieldCheck, label: 'Into', value: 'Red teaming, app security, DevSecOps' },
  { icon: BookOpen, label: 'Studying', value: 'B.Sc. CSIT · sixth semester' },
  { icon: MapPin, label: 'Location', value: location },
]

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="min-w-0">
          <SectionHeader
            eyebrow="01 / About"
            title="DevOps and security, hands-on"
            description="Short version of who I am and what I actually spend my time on."
          />

          <Reveal delay={0.05} className="mt-7 space-y-4 text-sm leading-relaxed text-mist-300 sm:text-base">
            <p>
              I’m a sixth-semester <strong className="font-medium text-mist-100">B.Sc. CSIT student at
              Deerwalk Institute of Technology</strong>, working as a{' '}
              <strong className="font-medium text-mist-100">DevOps &amp; IT Intern at Deerwalk Groups</strong>{' '}
              since November 2024. The job is infrastructure work: containerising in-house applications,
              maintaining QA/staging/production environments, provisioning EC2 instances, integrating S3 storage,
              and keeping production Ubuntu servers running with PM2 and log monitoring.
            </p>
            <p>
              The security side of that work is what I care about most. I’ve built a custom{' '}
              <a href="#projects" className="text-accent-soft underline-offset-4 hover:underline">
                Semgrep SAST pipeline
              </a>{' '}
              with 8+ rules mapped to the OWASP Top 10, a{' '}
              <a href="#projects" className="text-accent-soft underline-offset-4 hover:underline">
                model-driven network security monitoring system
              </a>{' '}
              using Scapy, SQLite and an Isolation Forest, and a containerised{' '}
              <a href="#projects" className="text-accent-soft underline-offset-4 hover:underline">
                attack simulation lab
              </a>{' '}
              with OWASP Juice Shop. I also report vulnerabilities through the Coinbase bug bounty program and
              HackerOne, and do grey-box penetration testing.
            </p>
            <p>
              Some of the work has been less theoretical than expected — identifying a critical file-upload
              vulnerability in an in-house application that had been used as a backdoor, and fixing connectivity
              across the organisation’s network. I’m drawn to red teaming, cloud security and DevSecOps, and I’m at
              the stage where I learn fastest by building something and then trying to break it.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-7 flex flex-wrap gap-2">
            {(['cybersecurity', 'devops', 'cloud', 'networking'] as const).map((item, index) => (
              <Tag key={item} accent={(['rose', 'emerald', 'sky', 'violet'] as const)[index]}>
                {item}
              </Tag>
            ))}
          </Reveal>
        </div>

        {/* Pillars + facts */}
        <div className="min-w-0 space-y-4">
          <Reveal delay={0.08} className="grid gap-3 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <Card key={pillar.title} accent={pillar.accent} interactive className="p-5">
                <pillar.icon className="size-5 text-accent-color" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold text-mist-50">{pillar.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">{pillar.body}</p>
              </Card>
            ))}
          </Reveal>

          <Reveal delay={0.14}>
            <div style={accentStyle('cyan', { border: 24, background: 4 })} className="rounded-2xl border p-5">
              <p className="eyebrow">At a glance</p>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-ink-600 bg-ink-800">
                      <fact.icon className="size-4 text-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-mist-400">{fact.label}</dt>
                      <dd className="mt-0.5 text-[13px] text-mist-100">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="text-xs leading-relaxed text-mist-400">
              Currently at {primaryEducation.institution} — {primaryEducation.degree},{' '}
              {primaryEducation.status.toLowerCase()}. Open to internships and junior roles in DevOps, cloud or
              security.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
