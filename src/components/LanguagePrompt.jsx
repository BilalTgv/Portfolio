import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

// stagger delays (ms) for the terminal-boot-style reveal
const DELAY = {
  chrome: 0,
  line: 160,
  prompt: 320,
  option1: 460,
  option2: 540,
  row: 680,
  hint: 800,
}

export default function LanguagePrompt() {
  const { setLang } = useLanguage()
  const [value, setValue] = useState('')
  const en = translations.en.langPrompt
  const de = translations.de.langPrompt

  function choose(code) {
    setLang(code)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const v = value.trim().toLowerCase()
    if (v === '1' || v === 'en' || v === 'english') choose('en')
    else if (v === '2' || v === 'de' || v === 'german' || v === 'deutsch') choose('de')
  }

  return (
    <div className="lang-prompt" role="dialog" aria-label="Language selection">
      <div className="lang-prompt__window">
        <div
          className="term-bar__chrome lp-reveal"
          style={{ animationDelay: `${DELAY.chrome}ms` }}
        >
          <span className="term-dot" style={{ background: '#ff5f56' }} />
          <span className="term-dot" style={{ background: '#a87700' }} />
          <span className="term-dot" style={{ background: '#7bc47f' }} />
          <span className="term-bar__path">guest@portfolio: ~</span>
        </div>

        <div className="lang-prompt__body">
          <p
            className="lang-prompt__line dim lp-reveal"
            style={{ animationDelay: `${DELAY.line}ms` }}
          >
            {en.bootLine}
            <br />
            {de.bootLine}
          </p>

          <p
            className="lang-prompt__prompt lp-reveal"
            style={{ animationDelay: `${DELAY.prompt}ms` }}
          >
            <span className="cyan">{en.prompt}</span>
            {' / '}
            <span className="cyan">{de.prompt}</span>
          </p>

          <div className="lang-prompt__options">
            <button
              className="lang-prompt__option lp-reveal"
              style={{ animationDelay: `${DELAY.option1}ms` }}
              onClick={() => choose('en')}
              type="button"
            >
              <span className="phosphor">[1]</span> {en.optionEn}
            </button>
            <button
              className="lang-prompt__option lp-reveal"
              style={{ animationDelay: `${DELAY.option2}ms` }}
              onClick={() => choose('de')}
              type="button"
            >
              <span className="phosphor">[2]</span> {de.optionDe}
            </button>
          </div>

          <form
            className="lang-prompt__row lp-reveal"
            style={{ animationDelay: `${DELAY.row}ms` }}
            onSubmit={handleSubmit}
          >
            <span className="term-bar__prompt">$</span>
            <input
              className="term-bar__input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={`${en.placeholder} / ${de.placeholder}`}
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
          </form>

          <p
            className="lang-prompt__hint dim lp-reveal"
            style={{ animationDelay: `${DELAY.hint}ms` }}
          >
            {en.hint} · {de.hint}
          </p>
        </div>
      </div>
    </div>
  )
}
