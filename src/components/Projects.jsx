import { projects } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Go: '#00ADD8',
  Rust: '#dea584',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#':'#9179E4',
}

export default function Projects() {
  const { t, lang } = useLanguage()
  const dict = translations[lang || 'en']

  return (
    <section id="projects">
      <div className="container">
        <p className="eyebrow" id="projects-heading">
          {t('projects.command')}
        </p>

        <div className="proj-list">
          {projects.map((p) => (
            <a
              key={p.name}
              className="proj-row"
              href={p.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="proj-row__top">
                <span
                  className="proj-row__dot"
                  style={{ background: LANG_COLORS[p.lang] || 'var(--comment)' }}
                  aria-hidden="true"
                />
                <span className="proj-row__name">{p.name}/</span>
                <span className="proj-row__year dim">{p.year}</span>
              </div>
              <p className="proj-row__desc">
                {dict.projects.items[p.name] || p.desc}
              </p>
              <div className="proj-row__stack">
                {p.stack.map((s) => (
                  <span key={s} className="proj-row__tag">
                    {s}
                  </span>
                ))}
                {p.demo && (
                  <span className="proj-row__tag proj-row__tag--live">
                    {t('projects.live')}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

        <div className="proj-video">
          <p className="proj-video__title">{t('projects.showcaseTitle')}</p>
          <video
            className="proj-video__player"
            src={`${import.meta.env.BASE_URL}media/showcase.mp4`}
            poster={`${import.meta.env.BASE_URL}media/showcase-poster.jpg`}
            controls
            preload="metadata"
            playsInline
          />
          <p className="proj-video__desc">{t('projects.showcaseDesc')}</p>
        </div>

        <p className="proj-more dim">
          {t('projects.moreAt')}{' '}
          <a href="https://github.com/BilalTgv" target="_blank" rel="noreferrer">
            github.com/BilalTgv
          </a>
        </p>
      </div>
    </section>
  )
}
