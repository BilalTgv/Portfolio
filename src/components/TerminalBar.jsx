import { useMemo, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

// commands stay in English on purpose — like a real CLI, the verbs don't
// change with locale, only the surrounding text does
const SECTION_HEADINGS = {
  about: 'about-heading',
  projects: 'projects-heading',
  skills: 'skills-heading',
  contact: 'contact-heading',
}

// full list of completable commands, for the ghost-text autocomplete
const COMMANDS = [
  'start',
  'about',
  'projects',
  'skills',
  'contact',
  'help',
  'clear',
  'lang en',
  'lang de',
]

function getSuggestion(raw) {
  const v = raw.trim().toLowerCase()
  if (!v) return null
  const match = COMMANDS.find((c) => c.startsWith(v) && c !== v)
  return match || null
}

function scrollToHeading(headingId) {
  const el = document.getElementById(headingId)
  if (!el) return

  const bar = document.querySelector('.term-bar')
  const barHeight = bar ? bar.getBoundingClientRect().height : 0
  const availableHeight = window.innerHeight - barHeight

  // 0 = right under the sticky bar, 1 = bottom of the screen, 0.5 = dead
  // center of the visible area below the bar. Tuned to 0.1.
  const POSITION = 0.1

  const elRect = el.getBoundingClientRect()
  const elTop = elRect.top + window.scrollY
  const targetScroll = elTop - barHeight - (availableHeight * POSITION - elRect.height / 2)

  window.scrollTo({ top: targetScroll, behavior: 'smooth' })
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function TerminalBar({ user = 'guest', host = 'portfolio' }) {
  const { lang, setLang, t } = useLanguage()
  const [value, setValue] = useState('')
  const [log, setLog] = useState(null)
  const inputRef = useRef(null)

  const suggestion = useMemo(() => getSuggestion(value), [value])
  const suggestionRemainder = suggestion ? suggestion.slice(value.trim().length) : ''

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'help' || cmd === '?') {
      setLog(t('terminalBar.help'))
      return
    }
    if (cmd === 'clear') {
      setLog(null)
      return
    }

    if (cmd === 'home' || cmd === 'top' || cmd === 'start') {
      scrollToTop()
      setLog(null)
      return
    }
    if (cmd === 'lang' || cmd.startsWith('lang ')) {
      const arg = cmd.split(' ')[1]
      if (arg === 'en' || arg === 'de') {
        setLang(arg)
        setLog(t('terminalBar.langSet')(arg))
      } else {
        setLog(t('terminalBar.langUsage'))
      }
      return
    }
    if (SECTION_HEADINGS[cmd]) {
      scrollToHeading(SECTION_HEADINGS[cmd])
      setLog(null)
      return
    }

    setLog(t('terminalBar.notFound')(cmd))
  }

  function acceptSuggestion() {
    if (!suggestion) return false
    setValue(suggestion)
    return true
  }

  function handleKeyDown(e) {
    if (e.key === 'Tab') {
      // Tab normally moves focus to the next element — we hijack it here,
      // Minecraft/console-style, to accept the ghost suggestion instead.
      e.preventDefault()
      acceptSuggestion()
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Enter doubles as a fallback for Tab: if there's a suggestion still
    // showing, the first Enter fills it in rather than running the
    // (incomplete) command. Once the input matches a real command exactly,
    // the next Enter runs it.
    if (acceptSuggestion()) return
    runCommand(value)
    setValue('')
  }

  return (
    <div className="term-bar" id="top">
      <div className="term-bar__chrome">
        <span className="term-dot" style={{ background: '#ff5f56' }} />
        <span className="term-dot" style={{ background: '#a87700' }} />
        <span className="term-dot" style={{ background: '#7bc47f' }} />
        <span className="term-bar__path">
          {user}@{host}: ~
        </span>
        <button
          className="term-bar__langswitch"
          type="button"
          onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
          aria-label="toggle language"
          title="lang en|de"
        >
          {lang === 'en' ? 'EN' : 'DE'}
        </button>
      </div>

      <form className="term-bar__row" onSubmit={handleSubmit}>
        <span className="term-bar__prompt">$</span>

        <div className="term-bar__inputwrap">
          <div className="term-bar__ghost" aria-hidden="true">
            <span className="term-bar__ghost-typed">{value}</span>
            <span className="term-bar__ghost-suggest">{suggestionRemainder}</span>
          </div>
          <input
            ref={inputRef}
            className="term-bar__input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('terminalBar.placeholder')}
            aria-label="site command input"
            aria-autocomplete="inline"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </form>

      {log && <div className="term-bar__log">{log}</div>}

      <nav className="term-bar__nav">
        {['start', 'about', 'projects', 'skills', 'contact'].map((r) => (
          <button
            key={r}
            className="term-bar__navlink"
            onClick={() => runCommand(r)}
            type="button"
          >
            {r}
          </button>
        ))}
      </nav>
    </div>
  )
}
