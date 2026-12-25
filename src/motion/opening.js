// The opening sheet is shown once per visit, and only to someone who arrives on the home page itself.
import { reduced } from './scroll'

const KEY = 'opened'
let open
/* Settles when the page behind the sheet may start its own entrance. Null when there is no sheet. */
export let opening = null
export const letIn = () => { open?.(); opening = null }

export function begins(pathname, hash) {
  try { if (sessionStorage.getItem(KEY)) return false; sessionStorage.setItem(KEY, '1') } catch { /* storage unavailable */ }
  if (pathname !== '/' || hash || scrollY > 0 || reduced()) return false
  opening = new Promise((r) => { open = r })
  return true
}
