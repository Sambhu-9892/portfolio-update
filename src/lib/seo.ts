/**
 * Injects the runtime-dependent SEO tags.
 *
 * `canonical`, `og:url` and `og:image` depend on where the site is deployed
 * (repository root, `/<repo>/` subpath, or a custom domain), so they are
 * written from the browser at runtime. Everything that is identical in every
 * environment lives statically in index.html.
 */
import { assetUrl, seo, siteOrigin } from '../config'

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    const [key, name] = selector
      .replace(/meta\[|\]|\s|\./g, '')
      .split('=')
    element.setAttribute(key, name)
    document.head.appendChild(element)
  }
  element.setAttribute(attribute, value)
}

export function applySeoMeta() {
  const origin = siteOrigin()
  if (!origin) return

  const path = window.location.pathname
  const canonical = `${origin}${path}`

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = canonical

  setMeta('meta[property="og:url"]', 'content', canonical)
  setMeta('meta[property="og:image"]', 'content', `${origin}${assetUrl(seo.ogImage)}`)
  setMeta('meta[name="twitter:image"]', 'content', `${origin}${assetUrl(seo.ogImage)}`)
  setMeta('meta[name="twitter:title"]', 'content', seo.title)
  setMeta('meta[name="description"]', 'content', seo.description)
}
