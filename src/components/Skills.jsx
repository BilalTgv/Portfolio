import { useLanguage } from '../i18n/LanguageContext'


// Group keys are kept in English on purpose, like real JSON keys.
const GROUPS = [
  { key: 'languages', items: ['C#', 'C++', 'Python', 'PHP', 'JavaScript'] },
  { key: 'frontend', items: ['React', 'Vite', 'CSS'] },
  { key: 'backend', items: ['Node.js', 'FastAPI', 'MSSQL', 'Redis'] },
  { key: 'tools', items: ['Git', 'Docker', 'Linux', 'Blender', 'Godot'] },
]

export default function Skills() {
  const { t } = useLanguage()
  return (
    <section id="skills">
      <div className="container">
        <p className="eyebrow" id="skills-heading">
          {t('skills.command')}
        </p>
        <div className="skills-json">
          <span className="dim">{'{'}</span>
          {GROUPS.map((g, i) => (
            <div key={g.key} className="skills-json__row">
              <span className="cyan">"{g.key}"</span>
              <span className="dim">: [</span>
              <div className="skills-json__items">
                {g.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
              <span className="dim">]{i < GROUPS.length - 1 ? ',' : ''}</span>
            </div>
          ))}
          <span className="dim">{'}'}</span>
        </div>
      </div>
    </section>
  )
}
