import TerminalBar from './components/TerminalBar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Showcase from './components/Showcase'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LanguagePrompt from './components/LanguagePrompt'
import ParticlesBackground from './components/ParticlesBackground'
import { useLanguage } from './i18n/LanguageContext'

export default function App() {
  const { lang, ready } = useLanguage()

  // avoid a flash of content before we've checked localStorage
  if (!ready) return null

  if (!lang) {
    return (
      <>
        <ParticlesBackground />
        <LanguagePrompt />
      </>
    )
  }

  return (
    <>
      <ParticlesBackground />
      <TerminalBar />
      <Hero />
      <About />
      <Projects />
      <Showcase />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}
