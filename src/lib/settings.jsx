import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { id } from '../content/id'

const Settings = createContext(null)
const read = (k, allowed, fallback) => {
  try { const v = localStorage.getItem(k); return allowed.includes(v) ? v : fallback } catch { return fallback }
}
const write = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } }

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => read('theme-v2', ['light', 'dark', 'blue'], 'blue'))
  const [lang, setLang] = useState(() => read('lang', ['en', 'id'], 'en'))
  useEffect(() => { document.documentElement.dataset.theme = theme; write('theme-v2', theme); document.querySelector('meta[name=theme-color]')?.setAttribute('content', `rgb(${getComputedStyle(document.documentElement).getPropertyValue('--b').trim().replace(/ /g, ', ')})`) }, [theme])
  useEffect(() => { document.documentElement.lang = lang; write('lang', lang) }, [lang])
  const t = useCallback((s) => (lang === 'id' && id[s]) || s, [lang])
  const value = useMemo(() => ({ theme, setTheme, lang, setLang, t }), [theme, lang, t])
  return <Settings.Provider value={value}>{children}</Settings.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSettings = () => useContext(Settings)
