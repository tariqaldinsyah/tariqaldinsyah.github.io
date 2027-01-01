import { useEffect, useRef } from 'react'
import { grain, squares } from '../motion/squares'
import { useSettings } from '../lib/settings'

/* five squares wide and seven high, one number for each row */
const LETTERS = { H: [17, 17, 17, 31, 17, 17, 17], A: [14, 17, 17, 31, 17, 17, 17], L: [16, 16, 16, 16, 16, 16, 31], O: [14, 17, 17, 17, 17, 17, 14], E: [31, 16, 16, 30, 16, 16, 31], 4: [17, 17, 17, 31, 1, 1, 1], 0: [14, 17, 17, 17, 17, 17, 14] }

const ease = (n) => { const m = Math.min(1, Math.max(0, n)); return m * m * (3 - 2 * m) }

/* A board of squares that writes one word. The squares of the word come in at their own moment, a wave runs under it,
   and the pointer colors what it touches, or pushes the squares of a loose word apart. */
export default function PixelWord({ word, loose }) {
  const { still, theme } = useSettings()
  const box = useRef(null), canvas = useRef(null)
  useEffect(() => {
    const wide = word.length * 6 - 1
    const shade = ({ x, y, t, cols, rows, near, age }) => {
      // the word is drawn as large as the board allows, in blocks of whole squares
      const k = Math.max(1, Math.min(Math.floor((cols - 4) / wide), Math.floor((rows - 4) / 7)))
      const g = grain(x, y), push = loose ? near * 14 : 0
      const lx = Math.floor((x + (g - .5) * push - Math.floor((cols - wide * k) / 2)) / k), ly = Math.floor((y + (grain(y, x) - .5) * push - Math.floor((rows - 7 * k) / 2)) / k)
      if (lx >= 0 && lx < wide && ly >= 0 && ly < 7 && lx % 6 < 5 && LETTERS[word[Math.floor(lx / 6)]][ly] >> (4 - lx % 6) & 1) {
        const since = age - g * .9 - lx * .035
        if (since > 0) {
          const accent = Math.max(1 - since / .4, loose ? 0 : ease((near - .1) / .3))
          return accent > 0 ? 3 + accent : 3 - ease((Math.sin(lx * .5 + ly * .3 - t * 1.6 + g) - .2) / .7)
        }
      }
      return .16 + .24 * Math.sin(x * .16 + y * .22 - t * .9) * Math.cos(y * .12 - x * .05 + t * .4) + (g - .5) * .3 + near * (loose ? .2 : .8)
    }
    return squares(box.current, canvas.current, { cell: 10, most: .3, quiet: still, shade })
  }, [word, loose, still, theme])
  return <div className="pixel-word" ref={box}><canvas ref={canvas} aria-hidden="true" /><i className="squares-grid" /></div>
}
