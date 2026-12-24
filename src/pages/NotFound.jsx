import { BarLink } from '../components/ui'
import { useSettings } from '../lib/settings'
import { useMeta } from '../lib/useMeta'

export default function NotFound() {
  const { t } = useSettings()
  useMeta(t('Page not found'))
  return <div className="case"><div className="wrap"><header className="case-head"><div><h1>{t('Page not found')}</h1><p>{t('This page has moved or never existed.')}</p></div></header><BarLink dark to="/" title={t('Back to home')} note="" /></div></div>
}
