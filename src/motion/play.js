/* Entrances run by the browser itself (Web Animations), away from the page's own work, so they stay smooth on a busy page.
   Everything only animates opacity, movement and clipping, and hands the element back to the stylesheet at the end. */
export const EASE = { out: 'cubic-bezier(.165, .84, .44, 1)', strong: 'cubic-bezier(.22, 1, .36, 1)', both: 'cubic-bezier(.77, 0, .175, 1)', soft: 'cubic-bezier(.65, 0, .35, 1)', back: 'cubic-bezier(.34, 1.45, .64, 1)' }

export function play(els, from, { duration = 500, delay = 0, gap = 0, ease = EASE.out, to } = {}) {
  [...els].forEach((el, i) => {
    const start = typeof from === 'function' ? from(i) : from
    // without an end state the element's own style is the end
    el.animate(to ? [start, to] : [{ ...start, offset: 0 }], { duration, delay: delay + gap * i, easing: ease, fill: 'backwards' })
  })
}
