import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Cybersecurity, DevOpsCloud, Networking } from './components/FocusSections'
import { Education } from './components/Education'
import { Achievements } from './components/Achievements'
import { Leadership } from './components/Leadership'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'

export default function App() {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:border focus:border-accent/50 focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-accent-soft"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Cybersecurity />
        <DevOpsCloud />
        <Networking />
        <Education />
        <Achievements />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
