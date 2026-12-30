import { useEffect, useRef } from 'react'
import { Img } from './ui'
import { grain, squares } from '../motion/squares'
import { useSettings } from '../lib/settings'

/* The portrait in front of soft squares. Rings travel outwards from behind the head. */
const shade = ({ x, y, t, cols, rows, near }) => {
  const r = Math.hypot(x + .5 - cols / 2, (y + .5 - rows * .34) * .92)
  return .62 - r * .017 + .26 * Math.sin(r * .62 - t * 1.1) + (grain(x, y) - .5) * .34 + near * .7
}

export default function PixelPortrait({ alt }) {
  const { still, theme } = useSettings()
  const box = useRef(null), canvas = useRef(null)
  useEffect(() => squares(box.current, canvas.current, { cell: 9, quiet: still, shade }), [still, theme])
  return <div className="portrait" ref={box}><canvas ref={canvas} aria-hidden="true" /><Img name="portrait" alt={alt} /></div>
}
