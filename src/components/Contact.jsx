import { useLanguage } from '../i18n/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" style={{ borderBottom: 'none' }}>
      <div className="container">
        <p className="eyebrow" id="contact-heading">
          {t('contact.command')}
        </p>
        <div className="panel">
          <p className="panel__text">{t('contact.intro')}</p>
          <div className="contact-links">
            <a className="contact-links__item" href="mailto:tungaevbilal@gmail.com">
              <span className="dim">{t('contact.email')}</span> tungaevbilal@gmail.com
            </a>
            <a
              className="contact-links__item"
              href="https://github.com/BilalTgv"
              target="_blank"
              rel="noreferrer"
            >
              <span className="dim">{t('contact.github')}</span> github.com/BilalTgv
            </a>
            <a
              className="contact-links__item"
              href="https://www.linkedin.com/in/bilal-tungaev-6b058b435/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="dim">{t('contact.linkedin')}</span> linkedin.com/in/bilal-tungaev
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
