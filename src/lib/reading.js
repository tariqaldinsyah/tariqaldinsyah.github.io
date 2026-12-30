import { useLayoutEffect, useRef, useState } from 'react'

/* How much of a project to show. The short version keeps the story and folds the chapters away. The choice is remembered. */
const KEY = 'read'
const read = () => { try { return localStorage.getItem(KEY) === 'full' } catch { return false } }
export function useReading() {
  const [full, setFull] = useState(read)
  const first = useRef(true)
  const change = (v) => { setFull(v); try { localStorage.setItem(KEY, v ? 'full' : 'short') } catch { /* storage unavailable */ } }
  // the page has a new length: colors, squares and scroll positions are worked out again
  useLayoutEffect(() => { if (first.current) { first.current = false; return } dispatchEvent(new Event('page:length')) }, [full])
  return [full, change]
}
