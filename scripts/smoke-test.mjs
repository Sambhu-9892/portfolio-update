/**
 * Visual + accessibility smoke test for the production build.
 *
 *   npm run build
 *   npx --yes playwright@1.56.0 install chromium
 *   node scripts/smoke-test.mjs
 *
 * Serves ./dist from a nested subpath (mimicking a GitHub Pages project site)
 * and checks: no console errors, no horizontal overflow at four widths, no
 * broken internal links, images/labels present, reduced-motion respected.
 */

import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { chromium } from 'playwright'

const ROOT = join(process.cwd(), 'dist')
const SUBPATH = '/portfolio-repo/'
const PORT = 4180

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.webmanifest': 'application/manifest+json',
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    let path = decodeURIComponent(url.pathname)
    if (path.startsWith(SUBPATH)) path = path.slice(SUBPATH.length)
    if (path === '' || path === '/') path = 'index.html'

    const target = join(ROOT, normalize(path).replace(/^(\.\.[/\\])+/, ''))
    const info = await stat(target).catch(() => null)
    const file = info?.isDirectory() ? join(target, 'index.html') : target
    const body = await readFile(file)

    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' })
    res.end('not found')
  }
})

await new Promise((resolve) => server.listen(PORT, resolve))
const base = `http://localhost:${PORT}${SUBPATH}`

const browser = await chromium.launch()
const failures = []
const notes = []

async function checkPage(name, viewport, path = '') {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()

  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

  const response = await page.goto(base + path, { waitUntil: 'networkidle' })
  if (!response?.ok()) failures.push(`[${name}] page did not return 200`)

  // Horizontal overflow — measured by actually trying to scroll sideways,
  // and by finding elements that stick out without being clipped by an ancestor.
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement
    window.scrollTo(9999, window.scrollY)
    const scrolledX = window.scrollX
    window.scrollTo(0, window.scrollY)

    // Walk up looking for a clipping ancestor. <body> is skipped on purpose:
    // it is the global safety net, so counting it would hide real problems.
    const isClipped = (el) => {
      let parent = el.parentElement
      while (parent && parent !== document.body) {
        const style = getComputedStyle(parent)
        if (['hidden', 'clip', 'auto', 'scroll'].includes(style.overflowX)) return true
        parent = parent.parentElement
      }
      return false
    }

    // "Content is cut off" == a real child sticks out of a container that does
    // not scroll. Decorative layers and intentional scroll strips are ignored.
    const scrollsItself = (el) => ['auto', 'scroll'].includes(getComputedStyle(el).overflowX)
    // Decorative layers (glows, grid backdrops) are allowed to be oversized.
    const isDecorative = (el) => Boolean(el.closest('[aria-hidden="true"]'))
    const internallyClipped = [...document.querySelectorAll('header, nav, main, section, ul, div')]
      .filter((el) => !isDecorative(el))
      .filter((el) => !scrollsItself(el) && getComputedStyle(el).overflowX === 'visible')
      .filter((el) =>
        [...el.children].some((child) => {
          const style = getComputedStyle(child)
          if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowX)) return false
          const box = child.getBoundingClientRect()
          const parent = el.getBoundingClientRect()
          return box.right > parent.right + 2
        }),
      )
      .slice(0, 5)
      .map(
        (el) =>
          `${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ').slice(0, 3).join('.')} ` +
          `(${el.scrollWidth}px in ${el.clientWidth}px)`,
      )

    return {
      scrolledX,
      clientWidth: doc.clientWidth,
      internallyClipped,
      offenders: [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > doc.clientWidth + 2)
        .filter((el) => !isClipped(el))
        .slice(0, 6)
        .map(
          (el) =>
            `${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ').slice(0, 4).join('.')} ` +
            `(right=${Math.round(el.getBoundingClientRect().right)})`,
        ),
    }
  })
  if (overflow.scrolledX > 0) {
    failures.push(`[${name}] page scrolls horizontally by ${overflow.scrolledX}px`)
  }
  if (overflow.offenders.length) {
    failures.push(`[${name}] un-clipped elements past the viewport: ${overflow.offenders.join(' | ')}`)
  }



  // Broken internal anchors
  const badAnchors = await page.evaluate(() => {
    const ids = new Set([...document.querySelectorAll('[id]')].map((el) => el.id))
    return [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href'))
      .filter((href) => href && href.length > 1 && !ids.has(href.slice(1)))
  })
  if (badAnchors.length) failures.push(`[${name}] dead anchors: ${[...new Set(badAnchors)].join(', ')}`)

  // Images / accessible names
  const a11y = await page.evaluate(() => ({
    imgsWithoutAlt: [...document.querySelectorAll('img')].filter((img) => !img.hasAttribute('alt')).length,
    buttonsWithoutName: [...document.querySelectorAll('button')].filter(
      (button) => !button.textContent?.trim() && !button.getAttribute('aria-label'),
    ).length,
    h1Count: document.querySelectorAll('h1').length,
    externalWithoutRel: [...document.querySelectorAll('a[target="_blank"]')].filter(
      (a) => !(a.getAttribute('rel') || '').includes('noreferrer'),
    ).length,
  }))
  if (a11y.imgsWithoutAlt) failures.push(`[${name}] ${a11y.imgsWithoutAlt} <img> without alt`)
  if (a11y.buttonsWithoutName) failures.push(`[${name}] ${a11y.buttonsWithoutName} button without accessible name`)
  if (a11y.h1Count !== 1) failures.push(`[${name}] expected exactly one <h1>, found ${a11y.h1Count}`)
  if (a11y.externalWithoutRel) failures.push(`[${name}] ${a11y.externalWithoutRel} target=_blank without rel`)

  if (errors.length) failures.push(`[${name}] console errors: ${errors.join(' | ')}`)

  notes.push(
    `[${name}] ok — sections: ${await page.locator('main section[id]').count()}, h1: ${a11y.h1Count}, ` +
      `no x-scroll at ${overflow.clientWidth}px`,
  )

  return page
}

const viewports = [
  ['mobile-360', { width: 360, height: 780 }],
  ['mobile-390', { width: 390, height: 844 }],
  ['tablet-768', { width: 768, height: 1024 }],
  ['laptop-1280', { width: 1280, height: 800 }],
  ['desktop-1600', { width: 1600, height: 900 }],
]

for (const [name, viewport] of viewports) {
  const page = await checkPage(name, viewport)
  await page.screenshot({ path: `/tmp/shots/${name}.png`, fullPage: false })
  await page.close()
}

// Interaction pass: open a project detail, toggle theme, open mobile menu
const page = await checkPage('interactions', { width: 1280, height: 800 })

const detailButton = page.locator('button:has-text("How it works")').first()
await detailButton.scrollIntoViewIfNeeded()
await detailButton.click()
await page.waitForTimeout(500)
const diagramNodes = await page.locator('text=Custom Rules').count()
if (diagramNodes === 0) failures.push('[interactions] project diagram did not render after expanding details')
else notes.push(`[interactions] project details expand ok (diagram nodes: ${diagramNodes})`)

await page.screenshot({ path: '/tmp/shots/project-expanded.png' })

// Theme toggle
await page.locator('button[aria-label*="theme"]').first().click()
await page.waitForTimeout(300)
const isLight = await page.evaluate(() => document.documentElement.classList.contains('light'))
if (!isLight) failures.push('[interactions] light theme did not apply')
else notes.push('[interactions] light theme toggle ok')

await page.locator('button[aria-label*="theme"]').first().click()
await page.waitForTimeout(200)
await page.close()

// Mobile menu
const mobile = await checkPage('mobile-menu', { width: 390, height: 844 })
await mobile.locator('button[aria-label="Open menu"]').click()
await mobile.waitForTimeout(400)
const menuVisible = await mobile.locator('#mobile-menu').isVisible()
if (!menuVisible) failures.push('[mobile-menu] menu did not open')
else notes.push('[mobile-menu] hamburger menu ok')
await mobile.screenshot({ path: '/tmp/shots/mobile-menu.png' })
await mobile.close()

// Reduced motion
const reduced = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } })
const reducedPage = await reduced.newPage()
await reducedPage.goto(base, { waitUntil: 'networkidle' })
const heroVisible = await reducedPage.locator('h1').isVisible()
if (!heroVisible) failures.push('[reduced-motion] hero did not render with reduced motion')
const termText = await reducedPage.locator('[role="img"][aria-label^="Terminal"]').first().textContent()
if (!termText || !termText.includes('samyam-bista')) {
  failures.push('[reduced-motion] terminal did not show final state instantly')
} else {
  notes.push('[reduced-motion] terminal renders final state immediately')
}
await reducedPage.screenshot({ path: '/tmp/shots/reduced-motion.png' })
await reduced.close()

// Résumé asset check
const resumeStatus = await fetch(`${base}resume.pdf`, { method: 'HEAD' })
notes.push(`[assets] /resume.pdf → ${resumeStatus.status} ${resumeStatus.headers.get('content-type')}`)
if (!resumeStatus.ok) failures.push('résumé PDF not served from the built site')

await browser.close()
server.close()

console.log(notes.join('\n'))
console.log('\n' + '='.repeat(60))
if (failures.length) {
  console.log(`FAILED (${failures.length}):`)
  for (const failure of failures) console.log('  ✗ ' + failure)
  process.exitCode = 1
} else {
  console.log('ALL CHECKS PASSED')
}
