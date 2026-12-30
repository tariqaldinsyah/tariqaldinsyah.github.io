import PixelWord from '../components/PixelWord'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'
import Pill from '../motion/Pill'

export default function NotFound() {
  const { t } = useSettings()
  useMeta(t('Page not found'))
  return (
    <div className="case"><div className="wrap lost"><div className="card end-main">
      <PixelWord word="404" loose />
      <div className="end-say"><div><h1>{t('Page not found')}</h1><p>{t('This page has moved or never existed.')}</p></div><Pill solid to="/">{t('Back to home')}</Pill></div>
    </div></div></div>
  )
}
