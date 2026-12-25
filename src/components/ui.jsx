import { Link } from 'react-router-dom'
import { icons } from '../lib/icons'
import { useSettings } from '../lib/settings'
import { Count } from '../motion/text'

export function Icon({ name, size = 24, className = '' }) {
  return <span className={`icon ${className}`} style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />
}

export const Img = ({ name, alt, ...rest }) => <img src={`/assets/${name}.webp`} alt={alt} loading="lazy" decoding="async" {...rest} />

export function Tags({ list, big }) {
  return <ul className={`tags${big ? ' tags-lg' : ''}`}>{list.map((s) => <li key={s}>{s}</li>)}</ul>
}

export function Metrics({ items, className = '' }) {
  const { t } = useSettings()
  return (
    <dl className={`metrics ${className}`} data-count={items.length}>
      {items.map(([n, s]) => <div className="card metric" key={s}><dt><Count>{t(n)}</Count></dt><dd>{t(s)}</dd></div>)}
    </dl>
  )
}

/* A row of images that keeps the proportions of the Figma row (300px high at desktop width). */
export function ImageRow({ images, className = '' }) {
  const { t } = useSettings()
  const total = images.reduce((a, [w]) => a + w, 0) + 16 * (images.length - 1)
  return (
    <div className={`image-row ${className}`} style={{ gridTemplateColumns: images.map(([w]) => `${w}fr`).join(' '), aspectRatio: `${total} / 300` }}>
      {images.map(([w, name, alt, fit]) => (
        <div className="shot" key={name} style={{ '--ratio': `${w} / 300` }}>
          <Img name={name} alt={t(alt)} className={typeof fit === 'object' ? 'placed' : 'fill'} style={typeof fit === 'object' ? fit : undefined} />
        </div>
      ))}
    </div>
  )
}

/* Screens in columns of the same height: the taller the pictures of a column, the narrower it gets. Each picture comes with its height / width. */
export function Gallery({ columns }) {
  const high = columns.map((c) => c.reduce((a, [, r]) => a + r, 0))
  return <div className="gallery" style={{ gridTemplateColumns: high.map((h) => `${(1 / h).toFixed(3)}fr`).join(' ') }}>{columns.map((c, i) => <div key={i}>{c.map(([name, r]) => <Img key={name} name={`g-${name}`} alt="" style={{ aspectRatio: `1 / ${r}` }} />)}</div>)}</div>
}

export function BarLink({ to, title, note, dark }) {
  return <Link className={`bar-link${dark ? ' bar-dark' : ''}`} to={to}><strong>{title}</strong><span>{note}</span></Link>
}
