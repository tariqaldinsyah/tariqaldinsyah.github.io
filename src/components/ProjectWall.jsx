import { useRef } from 'react'
import { useInView } from 'motion/react'
import { Link } from 'react-router-dom'
import { useSettings } from '../lib/settings'
import { reduced } from '../motion/scroll'
import { Count } from '../motion/text'
import { Icon, Img } from './ui'

/* The three kinds of projects, each shown with real screens or photos.
   Photos in the third card have no background, the Rakit mark takes the text color. */
const groups = [
  { id: 'websites', n: 38, name: 'Websites', of: ['CoopIn', 'Dira', 'iFMC'], pics: ['w-dira', 'w-ifmc', 'w-coopin'] },
  { id: 'mobile', n: 24, name: 'Mobile Apps', of: ['MyKisel', 'BayarAja', 'CoopIn'], pics: ['p-mykisel', 'p-coopin', 'p-bayaraja'] },
  { id: 'other', n: 4, name: 'Other Projects', of: ['Rakit', 'PEDATI', 'E-Tricycle', 'Ring Light'], pics: ['k-rakit', 'k-pedati', 'k-tricycle', 'k-ringlight'] },
]
const total = groups.reduce((a, g) => a + g.n, 0)

export default function ProjectWall() {
  const { t } = useSettings()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  return (
    <div className="kinds" ref={ref} data-wait={seen || reduced() ? undefined : ''}>
      {groups.map((g) => {
        const rest = g.n - g.of.length
        return (
          <Link className={`card kind kind-${g.id}`} to={`/projects#${g.id}`} key={g.id}>
            <span className="kind-pics" aria-hidden="true">{g.pics.map((p, i) => (p === 'k-rakit' ? <i key={p} style={{ '--i': i }} /> : <Img key={p} name={p} alt="" style={{ '--i': i }} />))}</span>
            <span className="kind-text"><strong className="num"><Count>{String(g.n)}</Count></strong><span><b>{t(g.name)}</b>{g.of.join(', ')}{rest > 0 && ` ${t('and')} ${rest} ${t('more')}`}</span><Icon name="chev16" size={16} /></span>
          </Link>
        )
      })}
      <Link className="card kinds-all" to="/projects">
        <span className="kinds-sum"><strong className="num">{total}</strong>{t('Product Designs')}</span>
        <span className="kinds-bar" aria-hidden="true">{groups.map((g) => <i key={g.id} style={{ flexGrow: g.n }} />)}</span>
        <span className="kinds-go">{t('See all projects')}<Icon name="chev16" size={16} /></span>
      </Link>
    </div>
  )
}
