/**
 * Injects the runtime-dependent SEO tags.
 *
 * `canonical`, `og:url` and `og:image` depend on where the site is deployed
 * (repository root, `/<repo>/` subpath, or a custom domain), so they are
 * written from the browser at runtime. Everything identical in every
 * environment lives statically in index.html.
 */
import { assetUrl, seo, siteOrigin } from '../config'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function applySeoMeta() {
  const origin = siteOrigin()
  if (!origin) return

  // Path of the page currently open, so the canonical matches what is served.
  const canonical = `${origin}${window.location.pathname}`

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = canonical

  const image = `${origin}${assetUrl(seo.ogImage)}`

  setMeta('property', 'og:url', canonical)
  setMeta('property', 'og:title', seo.title)
  setMeta('property', 'og:description', seo.description)
  setMeta('property', 'og:image', image)

  setMeta('name', 'twitter:url', canonical)
  setMeta('name', 'twitter:title', seo.title)
  setMeta('name', 'twitter:description', seo.description)
  setMeta('name', 'twitter:image', image)
}
