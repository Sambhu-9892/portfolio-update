import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { assetUrl, availability, email, github, linkedin, location, phone, remoteWork, resumeFile } from '../../config'
import { useAssetExists } from '../../hooks/useAssetExists'
import type { PanelProps } from '../SectionOverlay'

/**
 * Contact details.
 *
 * There is no contact form here on purpose: the site is static, so a form would
 * either go nowhere or need a third-party service pretending to be a backend.
 * A `mailto:` link and a clipboard button are honest and actually work.
 */
export default function ContactPanel(_props: PanelProps) {
  const [copied, setCopied] = useState(false)
  const hasResume = useAssetExists(resumeFile ? assetUrl(resumeFile) : '')

  const copyEmail = async () => {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const rows = [
    email
      ? {
          key: 'email',
          label: 'Email',
          value: email,
          icon: Mail,
          href: `mailto:${email}`,
          copyable: true,
        }
      : null,
    phone
      ? {
          key: 'phone',
          label: 'Phone',
          value: phone,
          icon: Phone,
          href: `tel:${phone.replace(/[^\d+]/g, '')}`,
          copyable: true,
        }
      : null,
    github
      ? {
          key: 'github',
          label: 'GitHub',
          value: github.replace(/^https?:\/\//, ''),
          icon: Github,
          href: github,
          external: true,
        }
      : null,
    linkedin
      ? {
          key: 'linkedin',
          label: 'LinkedIn',
          value: linkedin.replace(/^https?:\/\//, ''),
          icon: Linkedin,
          href: linkedin,
          external: true,
        }
      : null,
  ].filter((row): row is NonNullable<typeof row> => row !== null)

  return (
    <article className="flex flex-col gap-5">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">Contact</h2>
        <p className="prose-panel">
          Open to internships and junior roles in DevOps, cloud infrastructure or security. If you have
          a system that needs automating, a pipeline that needs fixing, or a network that needs
          explaining, I would like to hear about it.
        </p>

        <div className="mt-1 flex flex-wrap gap-1.5">
          {availability ? (
            <span className="chip chip-accent">
              <span className="status-dot" aria-hidden="true" />
              {availability}
            </span>
          ) : null}
          {remoteWork ? <span className="chip">{remoteWork}</span> : null}
          <span className="chip">
            <MapPin className="size-3" aria-hidden="true" />
            {location}
          </span>
        </div>
      </header>

      {rows.length === 0 ? (
        <p className="rounded-md border border-ws-500 bg-ws-800/40 p-4 text-[13px] text-ws-400">
          No contact details are configured yet. Add them in <code className="text-term-green">src/config.ts</code>.
        </p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {rows.map((row) => {
            const Icon = row.icon

            return (
              <li key={row.key} className="flex items-center gap-2.5 rounded-md border border-ws-500 bg-ws-800/40 p-3">
                <Icon className="size-4 shrink-0 text-term-blue" aria-hidden="true" />

                <a
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="min-w-0 flex-1 truncate text-[12.5px] text-ws-100 transition-colors hover:text-term-blue"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ws-500">
                    {row.label}
                  </span>
                  <span className="mt-0.5 block truncate">{row.value}</span>
                </a>

                {row.copyable ? (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn-icon size-7 shrink-0 border border-ws-500"
                    aria-label={`Copy ${row.label.toLowerCase()} to clipboard`}
                    title="Copy to clipboard"
                  >
                    {copied && row.key === 'email' ? (
                      <Check className="size-3.5 text-term-green" aria-hidden="true" />
                    ) : (
                      <Copy className="size-3.5" aria-hidden="true" />
                    )}
                  </button>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}

      <div className="flex flex-wrap gap-2">
        {email ? (
          <a href={`mailto:${email}`} className="btn btn-primary w-auto px-4">
            <Mail className="size-3.5" aria-hidden="true" />
            Send an email
          </a>
        ) : null}

        {hasResume ? (
          <a href={assetUrl(resumeFile)} download className="btn">
            Download résumé
          </a>
        ) : null}
      </div>

      <p aria-live="polite" className="min-h-4 font-mono text-[11px] text-term-green">
        {copied ? 'Copied to clipboard' : ''}
      </p>
    </article>
  )
}
