import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <p className="dim footer__line">
          guest@portfolio:~$ <span className="cyan">exit</span>
        </p>
        <p className="dim footer__meta">
          {t('footer.builtWith')} · © {year}
        </p>
      </div>
    </footer>
  )
}
