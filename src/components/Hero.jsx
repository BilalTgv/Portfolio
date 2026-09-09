import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  const bootLines = t('hero.bootLines')
  const [visibleLines, setVisibleLines] = useState(0)
  const [showHeadline, setShowHeadline] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setVisibleLines(bootLines.length)
      setShowHeadline(true)
      return
    }
    let i = 0
    const interval = setInterval(() => {
      i += 1
      setVisibleLines(i)
      if (i >= bootLines.length) {
        clearInterval(interval)
        setTimeout(() => setShowHeadline(true), 250)
      }
    }, 260)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="hero" style={{ borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div className="hero__boot" aria-hidden="true">
          {bootLines.slice(0, visibleLines).map((line, i) => (
            <div key={i} className="hero__boot-line">
              {line}
            </div>
          ))}
        </div>

        <div className={`hero__reveal ${showHeadline ? 'hero__reveal--in' : ''}`}>
          <h1 className="hero__name">Bilal Tungaev</h1>
          <p className="hero__role">
            <span className="cyan">{t('hero.role')}</span> {t('hero.roleSuffix')}
          </p>
          <p className="hero__desc">{t('hero.desc')}</p>
          <div className="hero__links">
            <a href="https://github.com/BilalTgv" target="_blank" rel="noreferrer">
              {t('hero.github')} ↗
            </a>
            <a href="mailto:tungaevbilal@gmail.com">{t('hero.email')} ↗</a>
            <a href="https://www.linkedin.com/in/bilal-tungaev-6b058b435/" target="_blank" rel="noreferrer">
              {t('hero.linkedin')} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
