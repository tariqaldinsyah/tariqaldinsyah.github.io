import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useSettings } from '../lib/settings'
import { Icon } from './ui'

/* What had to work first, on one band of pixels that gets thinner toward what could wait.
   Below it, on the same columns, the numbers that tell whether it works, or which way they should go. */
export default function Focus({ order, watch }) {
  const { t, lang } = useSettings(), say = (v) => (typeof v === 'string' ? v : v[lang]), ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' }), way = (n) => n === 'up' || n === 'down', open = watch.filter((w) => way(w[2])).length
  const note = open === watch.length ? 'There are no numbers yet. This is what I would look at first.' : open ? 'Where there is no number yet, I show which way it should go.' : 'The numbers that tell if it works.'
  return (
    <div className="fo" ref={ref} data-seen={seen || undefined}>
      <div className="fo-row">
        <div><h3>{t('The order')}</h3><p>{t('What had to work before the rest.')}</p></div>
        <ol className="fo-order">{order.map(([a, b], i) => <li key={i}><small>{t(['First', 'Then', 'Later'][i])}</small><b>{say(a)}</b><p>{say(b)}</p></li>)}</ol>
      </div>
      <div className="fo-row">
        <div><h3>{t('What to measure')}</h3><p>{t(note)}</p></div>
        <ul className="fo-watch" data-count={watch.length}>{watch.map(([a, b, n], i) => <li key={i}>
          <div className="fo-value">{way(n) ? <><Icon name={`line-trending-${n}`} size={32} /><small>{t(n === 'up' ? 'Should go up' : 'Should go down')}</small></> : <strong>{say(n)}</strong>}</div><b>{say(a)}</b><p>{say(b)}</p>
        </li>)}</ul>
      </div>
    </div>
  )
}
