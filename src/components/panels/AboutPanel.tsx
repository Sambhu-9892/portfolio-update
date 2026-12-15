import { Briefcase, Compass, Target } from 'lucide-react'
import { education, headline, location, name, role, roleLong } from '../../config'
import { experience as experienceData } from '../../data/experience'
import type { PanelProps } from '../SectionOverlay'

/** Long-form introduction. Terminal `about` prints the short version. */
export default function AboutPanel(_props: PanelProps) {
  const current = experienceData[0]

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">{name}</h2>
        <p className="font-mono text-xs text-term-blue">
          {role} · {roleLong}
        </p>
        <p className="prose-panel mt-1">{headline}</p>
      </header>

      <Section title="Introduction" icon={Compass}>
        <p className="prose-panel">
          I am a sixth-semester {education[0].program} student at {education[0].institution} in{' '}
          {location}, currently interning as a {role.toLowerCase()}. Most of what I know about
          infrastructure came from breaking it on purpose and then putting it back together.
        </p>
        <p className="prose-panel mt-3">
          Day to day that means troubleshooting network and system problems, supporting the
          infrastructure behind in-house applications, and automating the parts that keep getting
          repeated by hand. On the side I build projects across DevOps, cloud and security so the
          theory has somewhere to land.
        </p>
      </Section>

      <Section title="What I work on" icon={Briefcase}>
        <ul className="flex flex-col gap-2.5">
          {[
            {
              title: 'Cloud infrastructure',
              body: 'Provisioning and running AWS EC2 instances, integrating S3 storage into applications, and administering the Linux hosts behind them.',
            },
            {
              title: 'Automation',
              body: 'Docker images, Kubernetes deployments, Jenkins and GitHub Actions pipelines, and the Bash and Ansible that tie them together.',
            },
            {
              title: 'Networking and systems',
              body: 'Connectivity problems, DNS, routing, subnetting and the day-to-day administration of servers and the services on them.',
            },
            {
              title: 'Offensive security',
              body: 'Application security testing, custom static analysis rules, vulnerability assessment in a lab, and network anomaly detection.',
            },
          ].map((item) => (
            <li key={item.title} className="border-l border-ws-500 pl-3">
              <p className="font-mono text-[12px] text-ws-100">{item.title}</p>
              <p className="prose-panel mt-1">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Currently learning" icon={Target}>
        <ul className="flex flex-col gap-2">
          {[
            'Container orchestration beyond the basics — Services, scaling and debugging workloads that will not schedule.',
            'Infrastructure as code, so environments stop being rebuilt by hand.',
            'Detection engineering: tuning anomaly models and intrusion detection rules against real traffic.',
            'Writing up what I build — a habit I keep meaning to start and this portfolio is an attempt at.',
          ].map((item) => (
            <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-ws-300">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-term-blue" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Where I am heading" icon={Target}>
        <p className="prose-panel">
          Short term I want a role where I keep working on real infrastructure — cloud, CI/CD and the
          networking underneath — and get closer to security engineering as part of the job rather
          than beside it. The interesting problems to me are the ones where the fix has to hold up
          in production, not just in a lab.
        </p>
        {current ? (
          <p className="prose-panel mt-3 text-ws-400">
            Right now that means {current.role.toLowerCase()} at {current.organisation}, where I
            containerise applications, keep environments consistent and fix whatever breaks first.
          </p>
        ) : null}
      </Section>
    </article>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: typeof Compass
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ws-400">
        <Icon className="size-3.5 text-term-blue" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  )
}
