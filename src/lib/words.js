/* The Indonesian texts, keyed by the English ones. Empty until they are fetched. */
export const words = { id: {}, load: () => import('../content/id').then((m) => { words.id = m.id }) }
