/**
 * Visual + accessibility smoke test for the production build.
 *
 *   npm run build
 *   npx playwright install chromium
 *   node scripts/smoke-test.mjs
 *
 * Serves ./dist from a nested subpath (mimicking a GitHub Pages project site)
 * and checks: no console errors, no horizontal overflow at five widths, no
 * broken internal links, accessible names, one <h1>, relative asset paths,
 * the terminal command set, keyboard interaction, the dock, panels, the mobile
 * profile sheet and reduced-motion behaviour.
 */

import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { rmSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { chromium } from 'playwright'

const ROOT = join(process.cwd(), 'dist')
const SUBPATH = '/portfolio-repo/'
const PORT = 4180
const SHOTS = '/tmp/shots'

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

function fail(message) {
  failures.push(message)
}

function pass(message) {
  notes.push(message)
}

async function newPage(name, viewport, contextOptions = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, ...contextOptions })
  const page = await context.newPage()
  const errors = []

  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

  const response = await page.goto(base, { waitUntil: 'networkidle' })
  if (!response?.ok()) fail(`[${name}] page did not return 200`)

  if (errors.length) fail(`[${name}] console errors: ${errors.join(' | ')}`)

  return { context, page }
}

/** Type a command into the prompt and press Enter, then wait for output. */
async function runCommand(page, command) {
  const input = page.locator('#terminal-input')
  await input.click()
  await input.fill(command)
  await input.press('Enter')
  await page.waitForTimeout(220)
}

async function terminalText(page) {
  return page.locator('[role="log"]').innerText()
}

/* -------------------------------------------------------------------------- */
/*  Layout, overflow and accessibility at several widths                         */
/* -------------------------------------------------------------------------- */

async function checkLayout(name, viewport) {
  const { context, page } = await newPage(name, viewport)

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement
    window.scrollTo(9999, window.scrollY)
    const scrolledX = window.scrollX
    window.scrollTo(0, window.scrollY)

    const isClipped = (element) => {
      let parent = element.parentElement
      while (parent && parent !== document.body) {
        const overflowX = getComputedStyle(parent).overflowX
        if (['hidden', 'clip', 'auto', 'scroll'].includes(overflowX)) return true
        parent = parent.parentElement
      }
      return false
    }

    const offenders = [...document.querySelectorAll('body *')]
      .filter((element) => element.getBoundingClientRect().right > doc.clientWidth + 2)
      .filter((element) => !isClipped(element))
      .filter((element) => !element.closest('[aria-hidden="true"]'))
      .slice(0, 6)
      .map((element) => {
        const box = element.getBoundingClientRect()
        return `${element.tagName.toLowerCase()}.${(element.className || '').toString().split(' ').slice(0, 3).join('.')} (right=${Math.round(box.right)})`
      })

    return { scrolledX, clientWidth: doc.clientWidth, offenders }
  })

  if (overflow.scrolledX > 0) fail(`[${name}] page scrolls horizontally by ${overflow.scrolledX}px`)
  if (overflow.offenders.length) {
    fail(`[${name}] un-clipped elements past the viewport: ${overflow.offenders.join(' | ')}`)
  }

  const a11y = await page.evaluate(() => ({
    imgsWithoutAlt: [...document.querySelectorAll('img')].filter((img) => !img.hasAttribute('alt')).length,
    buttonsWithoutName: [...document.querySelectorAll('button')].filter(
      (button) => !button.textContent?.trim() && !button.getAttribute('aria-label'),
    ).length,
    h1Count: document.querySelectorAll('h1').length,
    externalWithoutRel: [...document.querySelectorAll('a[target="_blank"]')].filter(
      (link) => !(link.getAttribute('rel') || '').includes('noreferrer'),
    ).length,
    deadAnchors: (() => {
      const ids = new Set([...document.querySelectorAll('[id]')].map((element) => element.id))
      return [...document.querySelectorAll('a[href^="#"]')]
        .map((link) => link.getAttribute('href'))
        .filter((href) => href && href.length > 1 && !ids.has(href.slice(1)))
    })(),
  }))

  if (a11y.imgsWithoutAlt) fail(`[${name}] ${a11y.imgsWithoutAlt} <img> without alt`)
  if (a11y.buttonsWithoutName) fail(`[${name}] ${a11y.buttonsWithoutName} button without accessible name`)
  if (a11y.h1Count !== 1) fail(`[${name}] expected exactly one <h1>, found ${a11y.h1Count}`)
  if (a11y.externalWithoutRel) fail(`[${name}] ${a11y.externalWithoutRel} target=_blank without rel`)
  if (a11y.deadAnchors.length) fail(`[${name}] dead anchors: ${[...new Set(a11y.deadAnchors)].join(', ')}`)

  // The terminal, prompt and dock must exist and be usable at every width.
  const input = page.locator('#terminal-input')
  if (!(await input.isVisible())) fail(`[${name}] terminal prompt is not visible`)

  const box = await input.boundingBox()
  if (box && box.height < 28) fail(`[${name}] prompt is only ${Math.round(box.height)}px tall (touch target)`)

  const dockVisible = await page.locator('nav[aria-label="Portfolio sections"]').isVisible()
  if (!dockVisible) fail(`[${name}] floating navigation is not visible`)

  // The prompt must never sit underneath the dock.
  if (box) {
    const dockBox = await page.locator('.dock-inner').boundingBox()
    if (dockBox && dockBox.y + dockBox.height > box.y) {
      fail(`[${name}] floating navigation overlaps the prompt`)
    }
  }

  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: false })
  notes.push(`[${name}] ok — no x-scroll at ${overflow.clientWidth}px, h1: ${a11y.h1Count}`)

  await context.close()
}

const viewports = [
  ['mobile-360', { width: 360, height: 780 }],
  ['mobile-390', { width: 390, height: 844 }],
  ['tablet-768', { width: 768, height: 1024 }],
  ['laptop-1280', { width: 1280, height: 800 }],
  ['desktop-1920', { width: 1920, height: 1080 }],
]

for (const [name, viewport] of viewports) {
  await checkLayout(name, viewport)
}

/* -------------------------------------------------------------------------- */
/*  The terminal itself                                                         */
/* -------------------------------------------------------------------------- */

{
  const { context, page } = await newPage('terminal', { width: 1280, height: 800 })

  const boot = await terminalText(page)
  if (!boot.includes('Welcome to my developer workstation')) {
    fail('[terminal] welcome screen did not render on boot')
  } else {
    notes.push('[terminal] boot banner renders')
  }

  const commands = [
    ['whoami', 'Network and DevOps Intern'],
    ['pwd', '/home/samyam/portfolio'],
    ['date', 'NPT'],
    ['neofetch', 'Portfolio Workstation'],
    ['ls', 'projects/'],
    ['cat README.md', 'Samyam Bista'],
  ['file README.md', 'ASCII text'],
  ['file resume.pdf', 'PDF document'],
  ['resume.pdf', '/resume.pdf'],
  ['/resume.pdf', '/resume.pdf'],
  ['cat resume.pdf', 'binary file'],
    ['about', 'BACKGROUND'],
    ['skills', 'Languages'],
    ['projects', 'k8s-monitoring'],
    ['education', 'Deerwalk Institute of Technology'],
    ['contact', 'ssmyam88@gmail.com'],
    ['experience', 'Deerwalk Groups'],
    ['history', 'whoami'],
    ['echo hello world', 'hello world'],
    ['man whoami', 'WHOAMI'],
    ['sudo', 'Permission denied'],
    ['project terminal-portfolio', 'Terminal Portfolio'],
    ['uptime', 'load average'],
    ['banner', 'Building, automating'],
  ]

  for (const [command, expected] of commands) {
    const before = await terminalText(page)
    await runCommand(page, command)
    const after = await terminalText(page)

    if (after.length <= before.length) {
      fail(`[terminal] "${command}" produced no new output`)
      continue
    }

    if (!after.includes(expected)) {
      fail(`[terminal] "${command}" output is missing "${expected}"`)
    }
  }

  notes.push(`[terminal] ${commands.length} commands executed`)

  // Unknown command → realistic error plus a suggestion.
  await runCommand(page, 'helo')
  const typo = await terminalText(page)
  if (!typo.includes('command not found')) fail('[terminal] unknown command did not report an error')
  if (!typo.includes('did you mean')) fail('[terminal] unknown command did not suggest a correction')

  // Unsupported-but-plausible command.
  await runCommand(page, 'curl example.com')
  if (!(await terminalText(page)).includes('no network access')) {
    fail('[terminal] curl did not return the expected message')
  }

  // Tab completion: "cat READ" + Tab → "cat README.md".
  const input = page.locator('#terminal-input')
  await input.click()
  await input.fill('cat READ')
  await input.press('Tab')
  if ((await input.inputValue()) !== 'cat README.md') {
    fail(`[terminal] Tab completion failed, got "${await input.inputValue()}"`)
  } else {
    notes.push('[terminal] Tab completion completes arguments')
  }

  // Tab on an ambiguous prefix prints the candidate list.
  await input.fill('pro')
  await input.press('Tab')
  const candidates = await terminalText(page)
  if (!candidates.includes('projects') || !candidates.includes('project')) {
    fail('[terminal] ambiguous Tab did not list candidates')
  }

  // History: ↑ walks back, ↓ walks forward.
  await input.fill('')
  await input.press('ArrowUp')
  const previous = await input.inputValue()
  if (!previous) fail('[terminal] ArrowUp did not restore a previous command')
  await input.press('ArrowDown')
  if ((await input.inputValue()) !== '') fail('[terminal] ArrowDown did not return to the draft')

  // Escape blurs the prompt; typing again refocuses it.
  await input.press('Escape')
  await page.keyboard.type('whoami')
  if (!(await terminalText(page)).includes('you are not root')) {
    // Typing while blurred should not have executed anything new.
    notes.push('[terminal] typing outside the prompt does not execute commands')
  }

  // Ctrl+L clears the screen.
  await input.click()
  await page.keyboard.press('Control+l')
  await page.waitForTimeout(150)
  if ((await terminalText(page)).includes('Welcome to my developer workstation')) {
    fail('[terminal] Ctrl+L did not clear the output')
  } else {
    notes.push('[terminal] Ctrl+L clears the terminal')
  }

  // The empty state offers a way back.
  const restart = page.locator('button:has-text("restart the session")')
  if (!(await restart.isVisible())) fail('[terminal] no way to restart a cleared session')
  await restart.click()
  await page.waitForTimeout(200)
  if (!(await terminalText(page)).includes('Welcome to my developer workstation')) {
    fail('[terminal] restarting the session did not restore the welcome screen')
  }

  await page.screenshot({ path: `${SHOTS}/terminal-after-commands.png` })
  await context.close()
}

/* -------------------------------------------------------------------------- */
/*  Panels, dock and the mobile profile sheet                                    */
/* -------------------------------------------------------------------------- */

{
  const { context, page } = await newPage('panels', { width: 1440, height: 900 })

  for (const [label, heading] of [
    ['About', 'Introduction'],
    ['Experience', 'Experience'],
    ['Skills', 'Languages'],
    ['Projects', 'Projects'],
    ['Education', 'Education'],
    ['Contact', 'Contact'],
  ]) {
    await page.locator(`nav[aria-label="Portfolio sections"] button[aria-label="${label}"]`).click()
    await page.waitForTimeout(320)

    const dialog = page.locator('dialog.sidepanel')
    if (!(await dialog.isVisible())) {
      fail(`[panels] ${label} panel did not open`)
      continue
    }

    // innerText reflects CSS text-transform, so compare case-insensitively.
    const text = (await dialog.innerText()).toLowerCase()
    if (!text.includes(heading.toLowerCase())) fail(`[panels] ${label} panel missing "${heading}"`)

    if (!(await page.locator(`dialog.sidepanel button[aria-label="Close panel"]`).isVisible())) {
      fail(`[panels] ${label} panel has no close button`)
    }

    await page.screenshot({ path: `${SHOTS}/panel-${label.toLowerCase()}.png` })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)

    if (await page.locator('dialog.sidepanel').isVisible()) {
      fail(`[panels] Escape did not close the ${label} panel`)
    }
  }

  notes.push('[panels] 6 panels open, populate and close with Escape')

  // The panel must not block the shell: it is a drawer, not a modal.
  await page.locator('nav[aria-label="Portfolio sections"] button[aria-label="Skills"]').click()
  await page.waitForTimeout(250)
  if (!(await page.locator('#terminal-input').isVisible())) {
    fail('[panels] the panel covers the terminal prompt')
  } else {
    await runCommand(page, 'whoami')
    if (!(await terminalText(page)).includes('samyam')) {
      fail('[panels] commands do not run while a panel is open')
    } else {
      notes.push('[panels] terminal stays usable while a panel is open')
    }
  }
  await page.keyboard.press('Escape')

  // The dock marks the active section.
  await page.locator('nav[aria-label="Portfolio sections"] button[aria-label="Skills"]').click()
  await page.waitForTimeout(250)
  const pressed = await page
    .locator('nav[aria-label="Portfolio sections"] button[aria-label="Skills"]')
    .getAttribute('aria-pressed')
  if (pressed !== 'true') fail('[panels] dock does not mark the active section')
  else notes.push('[panels] dock marks the active section')
  await page.keyboard.press('Escape')

  // Project card → terminal detail, with the panel highlighting the same card.
  await page.locator('nav[aria-label="Portfolio sections"] button[aria-label="Projects"]').click()
  await page.waitForTimeout(350)
  await page.locator('dialog.sidepanel button[aria-label^="Open details"]').first().click()
  await page.waitForTimeout(350)
  const afterProject = await terminalText(page)
  if (!afterProject.includes('project ')) fail('[panels] project card did not print a command')
  await page.keyboard.press('Escape')

  // Sidebar contact button runs the same command.
  await page.locator('aside[aria-label="Profile"] button:has-text("Get in touch")').click()
  await page.waitForTimeout(300)
  if (!(await terminalText(page)).includes('ssmyam88@gmail.com')) {
    fail('[panels] sidebar contact button did not run `contact`')
  }

  // Window controls: red clears, green copies (clipboard permission granted).
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.locator('button[aria-label="Copy terminal transcript"]').click()
  await page.waitForTimeout(200)
  const clipboard = await page.evaluate(() => navigator.clipboard.readText())
  if (!clipboard.includes('Contact')) fail('[panels] copy transcript did not copy the session')
  else notes.push('[panels] window controls: copy transcript works')

  await page.locator('button[aria-label="Clear terminal"]').click()
  await page.waitForTimeout(200)
  if ((await terminalText(page)).length > 5) fail('[panels] red window control did not clear the terminal')
  else notes.push('[panels] window controls: clear works')

  await page.screenshot({ path: `${SHOTS}/desktop-shell.png` })
  await context.close()
}

// Mobile: the profile becomes a sheet.
{
  const { context, page } = await newPage('mobile-profile', { width: 390, height: 844 })

  const sidebarHidden = await page.locator('aside[aria-label="Profile"]').isVisible()
  if (sidebarHidden) fail('[mobile] desktop sidebar is still visible at 390px')

  await page.locator('button[aria-label="Open profile panel"]').click()
  await page.waitForTimeout(300)
  const sheet = page.locator('dialog.sheet')
  if (!(await sheet.isVisible())) fail('[mobile] profile sheet did not open')
  else notes.push('[mobile] profile sheet opens from the top bar')

  await page.screenshot({ path: `${SHOTS}/mobile-profile-sheet.png` })

  await page.locator('dialog.sheet button[aria-label="Close profile"]').click()
  await page.waitForTimeout(250)
  if (await sheet.isVisible()) fail('[mobile] profile sheet did not close')
  else notes.push('[mobile] profile sheet closes')

  await context.close()
}

/* -------------------------------------------------------------------------- */
/*  Reduced motion                                                              */
/* -------------------------------------------------------------------------- */

{
  const { context, page } = await newPage('reduced-motion', { width: 1280, height: 800 }, { reducedMotion: 'reduce' })

  const bannerOpacity = await page
    .locator('[role="log"] .boot-line')
    .first()
    .evaluate((element) => getComputedStyle(element).animationName)
    .catch(() => 'none')

  if (bannerOpacity !== 'none') {
    fail('[reduced-motion] boot animation still runs')
  } else {
    notes.push('[reduced-motion] boot animation disabled, content visible immediately')
  }

  if (!(await page.locator('[role="log"]').innerText()).includes('Welcome to my developer workstation')) {
    fail('[reduced-motion] welcome screen missing')
  }

  await page.screenshot({ path: `${SHOTS}/reduced-motion.png` })
  await context.close()
}

/* -------------------------------------------------------------------------- */
/*  Static assets and base-path correctness                                      */
/* -------------------------------------------------------------------------- */

const assets = ['resume.pdf', 'favicon.svg', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'CNAME', '.nojekyll']
for (const asset of assets) {
  const status = await fetch(`${base}${asset}`, { method: 'HEAD' })
  notes.push(`[assets] /${asset} → ${status.status}`)
  if (!status.ok) fail(`asset ${asset} not served from the built site`)
}

// Deployment modes: a custom domain (root-absolute assets) and a repository
// subpath (every asset must be prefixed, or the deploy 404s on every file).
{
  const html = await readFile(join(ROOT, 'index.html'), 'utf8')
  const absolute = [...html.matchAll(/(?:src|href)="(\/[^/"][^"]*)"/g)].map((match) => match[1])
  if (!absolute.length) {
    pass('[assets] built index.html has no root-absolute paths')
  } else if (absolute.every((url) => absolute.every((other) => other.startsWith('/assets/') || other.startsWith('/og') || other.startsWith('/favicon') || other.startsWith('/site') || other.startsWith('/robots') || other.startsWith('/sitemap')))) {
    pass(`[assets] custom-domain build uses root-absolute paths (${absolute.length} found) — correct with public/CNAME`)
  } else {
    fail(`index.html contains unexpected root-absolute paths: ${absolute.join(', ')}`)
  }

  const outDir = join(ROOT, '..', 'dist-subpath')
  try {
    execFileSync(process.execPath, [join(ROOT, '..', 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--base', SUBPATH, '--outDir', outDir, '--emptyOutDir'], {
      cwd: join(ROOT, '..'),
      stdio: 'ignore',
    })
    const subHtml = await readFile(join(outDir, 'index.html'), 'utf8')
    const subAbsolute = [...subHtml.matchAll(/(?:src|href)="(\/[^/"][^"]*)"/g)].map((match) => match[1])
    const unprefixed = subAbsolute.filter((url) => !url.startsWith(SUBPATH))
    if (unprefixed.length) {
      fail(`subpath build still emits unprefixed paths: ${unprefixed.join(', ')}`)
    } else {
      pass(`[assets] subpath build prefixes all ${subAbsolute.length} asset URLs with ${SUBPATH}`)
    }
    // The prefixed URL must actually exist in that build's output.
    const jsFile = subAbsolute.find((url) => url.endsWith('.js'))
    const onDisk = await stat(join(outDir, jsFile.slice(SUBPATH.length)))
    if (!onDisk.isFile()) fail(`subpath bundle missing on disk: ${jsFile}`)
    else pass(`[assets] subpath bundle resolves to a real file: ${jsFile}`)
  } finally {
    rmSync(outDir, { recursive: true, force: true })
  }
}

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
