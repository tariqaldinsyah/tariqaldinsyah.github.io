import { useSyncExternalStore } from 'react'

const query = () => matchMedia('(max-width: 767px)')
const watch = (go) => { const m = query(); m.addEventListener('change', go); return () => m.removeEventListener('change', go) }

/* true on a phone, for parts that are built differently there and not only laid out differently */
export const useSmall = () => useSyncExternalStore(watch, () => query().matches)
