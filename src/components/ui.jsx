import { memo } from 'react'
import { ratios } from '../lib/ratios'
import { Link } from 'react-router-dom'
import { icons } from '../lib/icons'
import { useSettings } from '../lib/settings'
import SwipeBar from './SwipeBar'
import { useSmall } from '../lib/useSmall'
import { Count } from '../motion/text'

/* the drawing keeps one identity, otherwise React would write it into the page again on every change */
const drawn = {}
export const Icon = memo(function Icon({ name, size = 24, className = '' }) {
  return <span className={`icon ${className}`} style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={drawn[name] ??= { __html: icons[name] }} />
})

/* --r is the shape of the picture, so its box can follow it and nothing is cut off */
export const Img = ({ name, alt, style, ...rest }) => <img src={`/assets/${name}.webp`} alt={alt} loading="lazy" decoding="async" style={{ '--r': ratios[name], ...style }} {...rest} />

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

/* A row of pictures of one height, each as wide as its own shape asks. On a phone the row is swiped sideways, so it can take the focus there.
   A picture with a place of its own (left, top, width) sits on a tile of w by 300. */
export function ImageRow({ images, className = '' }) {
  const { t } = useSettings(), small = useSmall(), shape = images.map(([w, name, , fit]) => (typeof fit === 'object' ? w / 300 : ratios[name]))
  return (
    <><div className={`image-row ${className}`} tabIndex={small && className ? 0 : undefined} style={{ gridTemplateColumns: shape.map((r) => `minmax(0, ${r}fr)`).join(' '), '--wide': Math.max(...shape) }}>
      {images.map(([, name, alt, fit], i) => (
        <div className="shot" key={name} style={{ aspectRatio: shape[i] }}>
          <Img name={name} alt={t(alt)} className={typeof fit === 'object' ? 'placed' : 'fill'} style={typeof fit === 'object' ? fit : undefined} />
        </div>
      ))}
    </div>{className && <SwipeBar />}</>
  )
}

export function Gallery({ columns }) {
  const small = useSmall()
  const high = columns.map((c) => c.reduce((a, [, r]) => a + r, 0)), wide = Math.max(...columns.flat().map(([, r]) => 1 / r))
  return <><div className="gallery" tabIndex={small ? 0 : undefined} style={{ gridTemplateColumns: high.map((h) => `${(1 / h).toFixed(3)}fr`).join(' '), '--wide': wide }}>{columns.map((c, i) => <div key={i}>{c.map(([name, r]) => <Img key={name} name={`g-${name}`} alt="" style={{ aspectRatio: `1 / ${r}` }} />)}</div>)}</div><SwipeBar /></>
}

export function BarLink({ to, title, note, dark }) {
  return <Link className={`bar-link${dark ? ' bar-dark' : ''}`} to={to}><strong>{title}</strong><span>{note}</span></Link>
}
