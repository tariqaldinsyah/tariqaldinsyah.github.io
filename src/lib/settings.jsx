import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { words } from './words'

const Settings = createContext(null)
const read = (k, allowed, fallback) => {
  try { const v = localStorage.getItem(k); return allowed.includes(v) ? v : fallback } catch { return fallback }
}
const write = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } }

// eslint-disable-next-line react-refresh/only-export-components
export const firstLang = () => read('lang', ['en', 'id'], 'en')

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => read('theme-v2', ['light', 'dark', 'blue'], 'blue'))
  const [lang, change] = useState(firstLang)
  useEffect(() => { document.documentElement.dataset.theme = theme; write('theme-v2', theme); document.querySelector('meta[name=theme-color]')?.setAttribute('content', `rgb(${getComputedStyle(document.documentElement).getPropertyValue('--nav').trim().replace(/ /g, ', ')})`) }, [theme])
  useEffect(() => { document.documentElement.lang = lang; write('lang', lang) }, [lang])
  // the Indonesian texts are only fetched by someone who reads them
  const setLang = useCallback((k) => { if (k === 'id') words.load().then(() => change(k)); else change(k) }, [])
  // every looping animation can be stopped with one button
  const [still, setStill] = useState(() => read('still', ['1', ''], '') === '1')
  useEffect(() => { document.documentElement.toggleAttribute('data-still', still); write('still', still ? '1' : '') }, [still])
  const t = useCallback((s) => (lang === 'id' && words.id[s]) || s, [lang])
  const value = useMemo(() => ({ theme, setTheme, lang, setLang, still, setStill, t }), [theme, lang, setLang, still, t])
  return <Settings.Provider value={value}>{children}</Settings.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSettings = () => useContext(Settings)
