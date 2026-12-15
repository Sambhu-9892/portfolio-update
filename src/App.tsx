import Home from './pages/Home'

/**
 * Single-screen application: there is no router, because there are no routes.
 *
 * Everything a visitor needs is reachable from the terminal or the dock, and
 * deep links would break on a GitHub Pages refresh without a 404 fallback —
 * so the app deliberately stays one page.
 */
export default function App() {
  return (
    <>
      <a
        href="#terminal-input"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:border focus:border-term-blue focus:bg-ws-850 focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-term-blue"
      >
        Skip to the terminal prompt
      </a>

      <main className="flex min-h-0 flex-1 flex-col">
        <Home />
      </main>
    </>
  )
}
