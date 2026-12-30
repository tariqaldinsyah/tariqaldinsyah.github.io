import { flushSync } from 'react-dom'
import { useSettings } from '../lib/settings'
import { countEvent } from '../lib/stats'
import { CV } from '../content/site'
import { reduced } from '../motion/scroll'
import { pixelTheme } from '../motion/pixels'

/* Every theme is a small piece of itself in squares: the page color runs into the card color. */
const themes = [
  ['light', 'Light', '#ffffff', ['#ffffff', '#dbe7fa', '#b4ccf4', '#86abeb']],
  ['dark', 'Dark', '#151515', ['#0b0b0b', '#262626', '#444444', '#6fe3ff']],
  ['blue', 'Blue', '#044ab3', ['#022a68', '#044ab3', '#2a7fe0', '#6fe3ff']],
]
const MAP = '0112101123011221122212233'
const Tile = ({ colors }) => (
  <svg className="tile" viewBox="0 0 32 32" aria-hidden="true">
    {[...MAP].map((n, i) => { const x = i % 5, y = Math.floor(i / 5); return <rect key={i} x={1 + x * 6.1} y={1 + y * 6.1} width="5.6" height="5.6" rx=".8" fill={colors[n]} style={{ '--i': x + 4 - y }} /> })}
  </svg>
)

function Themes() {
  const { theme, setTheme, t } = useSettings()
  const pick = (k, color) => {
    if (k === theme) return
    if (reduced()) return setTheme(k)
    pixelTheme(color, () => { flushSync(() => setTheme(k)); document.documentElement.dataset.theme = k })
  }
  return (
    <div className="ctl ctl-themes" role="group" aria-label={t('Theme')}>
      {themes.map(([k, label, color, colors]) => (
        <button key={k} type="button" aria-pressed={theme === k} aria-label={t(label)} title={t(label)} onClick={() => pick(k, color)}><Tile colors={colors} /><span className="ctl-name"><span>{t(label)}</span></span></button>
      ))}
    </div>
  )
}

function Language() {
  const { lang, setLang, t } = useSettings()
  return (
    <div className="ctl ctl-lang" role="group" aria-label={t('Language')} data-on={lang}>
      {['en', 'id'].map((k) => <button key={k} type="button" aria-pressed={lang === k} aria-label={k === 'en' ? 'EN, English' : 'ID, Bahasa Indonesia'} onClick={() => setLang(k)}>{k.toUpperCase()}</button>)}
    </div>
  )
}

export const Switches = () => <><Themes /><Language /></>

/* A selected frame with its cursor, as in Figma. */
export function InspectButton({ on, set, label }) {
  const { t } = useSettings()
  return (
    <button type="button" className="ctl-inspect" aria-pressed={on} aria-label={t('Design mode')} title={t('Design mode')} onClick={() => set(!on)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="ins-frame" d="M4 4h12v12H4z" pathLength="1" />
        {[[4, 4], [16, 4], [4, 16]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 1.75} y={y - 1.75} width="3.500" height="3.500" />)}
        <path className="ins-cursor" d="M12.500 12.500l3.300 9 1.700-4 4-1.700z" />
      </svg>{label && t('Design mode')}
    </button>
  )
}

export function CvButton() {
  const { t } = useSettings()
  return (
    <a className="ctl-cv" href={CV} target="_blank" rel="noopener" aria-label={t('Download CV')} onClick={() => countEvent('cv')}>
      <span>{t('Download CV')}</span>
      <i aria-hidden="true"><svg viewBox="0 0 24 24"><path className="cv-arrow" d="M12 4v11M7.500 10.500L12 15l4.500-4.500" /><path d="M5 19.500h14" /></svg></i>
    </a>
  )
}
