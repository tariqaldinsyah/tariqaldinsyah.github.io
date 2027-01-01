import { useEffect, useRef } from 'react'
import { Img } from './ui'
import { grain, squares } from '../motion/squares'
import { useSettings } from '../lib/settings'

/* The portrait in front of soft squares. Wide, faint bands drift past on a slant and leave empty room between them: no center, no rings, about a minute for one to pass. */
const shade = ({ x, y, t, near }) => {
  const drift = Math.sin(x * .085 + y * .13 - t * .09) + .8 * Math.sin(x * .05 - y * .09 + t * .06 + 2) + .5 * Math.sin((x + y) * .16 + t * .05 + 4)
  return .24 + drift * .27 + (grain(x, y) - .5) * .3 + near * .5
}

export default function PixelPortrait({ alt, children }) {
  const { still, theme } = useSettings()
  const box = useRef(null), canvas = useRef(null)
  useEffect(() => squares(box.current, canvas.current, { cell: 9, most: .34, quiet: still, shade }), [still, theme])
  return <div className="portrait" ref={box}><canvas ref={canvas} aria-hidden="true" /><i className="squares-grid" /><Img name="portrait" alt={alt} />{children}</div>
}
