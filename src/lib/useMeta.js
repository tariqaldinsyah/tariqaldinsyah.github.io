import { useEffect } from 'react'

export function useMeta(title) {
  useEffect(() => { document.title = title ? `${title} | Tariq Aldinsyah` : 'Tariq Aldinsyah | Product Designer' }, [title])
}
