# samyam-bista.github.io

A personal portfolio that behaves like a Linux workstation. The landing view is a
terminal window: navigation happens through commands, the profile lives in a
sidebar rail, and every command that means something visually also opens a panel.

Built with React 19, TypeScript, Vite 8, Tailwind CSS v4 and Lucide. Static site,
no backend, no router, deployed with GitHub Actions.

```
  ____  ______   __
 / ___||  _ \ \ / /
 \___ \| |_) \ V /
  ___) |  __/ | |
 |____/|_|    |_|
```

## Features

- **Functional terminal.** ~20 commands, tab completion with argument
  completion, command history (`↑`/`↓`), `Ctrl+C`, `Ctrl+L`, `Ctrl+A`/`Ctrl+E`,
  `Ctrl+U`, `Ctrl+W`, `←`/`→`, and printable characters re-focus the prompt from
  anywhere on the page.
- **Panels, not modals.** Navigation commands print their output *and* open a
  side panel. The panel is a non-modal drawer, so the prompt stays live while you
  read — `projects` then `contact` works without closing anything first. Escape
  closes it, and focus returns to the prompt.
- **Command-driven content.** `about`, `experience`, `skills`, `projects`,
  `education`, `contact`, `resume`, `achievements`, `leadership` — plus the
  jokes: `whoami`, `sudo`, `neofetch`, `uptime`, `date`, `pwd`, `ls`,
  `cat README.md`, `history`, `echo`, `man`, `clear`, `banner`, `project <id>`.
- **Safe by construction.** Nothing reaches a shell. Commands resolve against a
  fixed registry in `src/utils/terminalCommands.ts` and return structured output
  tokens, so no input is ever evaluated.
- **Responsive shell.** Profile rail on desktop, top bar plus slide-in profile
  sheet on mobile, horizontal command dock, ASCII art that steps down in size as
  the terminal narrows.
- **Accessibility.** One `h1`, labelled landmarks, skip link, visible focus
  rings, `aria-live` terminal log, real buttons, reduced-motion support, and
  panels that are reachable and dismissible by keyboard.
- **No console errors, verified in CI-able smoke tests.**

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc -b`, no emit |
| `npm run test:smoke` | Playwright checks against `dist/` (build first) |

The smoke test needs a browser once: `npx playwright install chromium`.

## Customising

Everything a visitor can read lives in two places.

**Identity, contact, links, SEO** — `src/config.ts`:

```ts
export const name = 'Samyam Bista'
export const role = 'Network and DevOps Intern'
export const email = 'ssmyam88@gmail.com'
export const socialLinks = { github: '…', linkedin: '…' }
export const avatar = { src: 'avatar.svg', alt: '…' }
```

To use a photo instead of the placeholder glyph, drop a square image in
`public/` (say `avatar.png`) and change `avatar.src`. If the file is missing the
UI falls back to a monogram instead of a broken image. Project and resume links
are only rendered when filled in, so there are no dead buttons.

**Content** — `src/data/`:

| File | Contents |
| --- | --- |
| `skills.ts` | Skill groups, levels and the `key` flag shown in the sidebar |
| `projects.ts` | Projects, stack, highlights, optional links and metrics |
| `experience.ts` | Roles and bullet points |
| `education.ts` | Degrees, focus areas, academic project, lab topology |
| `achievements.ts`, `leadership.ts` | Certifications and roles |
| `terminal.ts` | Banner, welcome copy, virtual files, tips, panel titles |

**Commands** — `src/data/commands.ts` holds the registry (name, aliases,
category, description, completion). The behaviour lives in
`src/utils/terminalCommands.ts`. Adding a command means adding one entry and one
handler; the help output, Tab completion, `man` pages and the dock pick it up
automatically.

**Look and feel** — `src/styles/globals.css`. The palette is defined as Tailwind
theme tokens (`ws-900` … `ws-50`, `term-blue`, `term-green`, `term-yellow`,
`term-red`) plus a few component classes (`.window`, `.window-bar`,
`.dock-item`, `.btn`, `.sidepanel`, `.sheet`). Animations are declared once and
disabled wholesale under `prefers-reduced-motion`.

## Project layout

```
src/
├─ components/          UI: terminal, profile rail, dock, panels
│  └─ panels/           Lazy-loaded About/Experience/Skills/Projects/Education/Contact
├─ data/                Static content + the command registry
├─ hooks/               Clock, history, terminal state, media queries, ASCII measuring
├─ lib/                 Palette helpers, SEO helpers
├─ utils/               Parser, command handlers, output builders, dates
├─ config.ts            Identity, contact, education, SEO, workstation metadata
└─ styles/globals.css   Design tokens and component classes
```

The initial bundle is ~102 kB gzipped; the six panels are separate chunks loaded
on first use.

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` lints, type-checks, builds and
publishes `dist/` on every push to `main`.

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Choose a domain:
   - **Custom domain** — put the hostname in `public/CNAME`. The build then uses
     `/` as its base.
   - **Project site** (`user.github.io/repo`) — no CNAME needed. The base falls
     back to `/<repo>/`, or set a `VITE_BASE` repository variable to override it.

`npm run test:smoke` verifies both modes: it serves the build from a nested
subpath and additionally builds with `--base /portfolio-repo/` to confirm every
asset URL is prefixed.

## Notes

Content is intentionally honest: no invented metrics, no security claims, and no
project links that were not supplied. Empty link fields simply do not render.