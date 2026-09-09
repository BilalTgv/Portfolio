import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="about">
      <div className="container">
        <p className="eyebrow" id="about-heading">
          {t('about.command')}
        </p>
        <div className="panel">
          <p className="panel__text">{t('about.p1')}</p>
          <p className="panel__text">{t('about.p2')}</p>
        </div>
      </div>
    </section>
  )
}
