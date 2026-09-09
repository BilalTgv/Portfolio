import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'portfolio-lang'

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'de') setLangState(saved)
    } catch (e) {
      // localStorage unavailable (private mode etc) — fall back to prompting every time
    }
    setReady(true)
  }, [])

  function setLang(next) {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch (e) {
      // ignore
    }
  }

  function t(path) {
    const dict = translations[lang || 'en']
    const value = path
      .split('.')
      .reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), dict)
    return value !== undefined ? value : path
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, ready, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
