/* A list or a small table drawn as cells. The rows always run from edge to edge, whatever the number of items:
   five items take one row of five, seven take four and three. */
const wide = { 5: [5], 7: [4, 3], 10: [5, 5], 11: [4, 4, 3], 17: [6, 6, 5] }
const mid = { 4: [2, 2], 5: [3, 2], 7: [3, 2, 2], 8: [2, 2, 2, 2], 10: [3, 3, 2, 2], 17: [3, 3, 3, 3, 3, 2] }
const rowsOf = (n, set) => set[n] ?? (n < 5 ? [n] : Array.from({ length: Math.ceil(n / (n % 4 ? 3 : 4)) }, (_, i) => Math.min(n % 4 ? 3 : 4, n - i * (n % 4 ? 3 : 4))))
const gcd = (a, b) => (b ? gcd(b, a % b) : a)

function place(n, set) {
  const rows = rowsOf(n, set)
  const all = rows.reduce((a, b) => a * b / gcd(a, b), 1)
  return { all, span: rows.flatMap((k) => Array(k).fill(all / k)), last: rows.at(-1) }
}

/* items: React nodes. parts: how many lines each cell has, so titles and texts sit level across a row. */
export default function Cells({ items, parts, className = '', as: Tag = 'ul', narrow }) {
  const fill = narrow && !className.includes('split') // beside a picture the cells grow with it, the text stays at the top
  const n = items.length, a = place(n, narrow ? mid : wide), b = place(n, mid)
  return <Tag className={`cells ${className}`} style={{ '--w': a.all, '--w2': b.all, '--parts': parts + (fill ? 1 : 0), gridAutoRows: fill ? `${'auto '.repeat(parts)}1fr` : undefined }}>{items.map((x, i) => {
    const ends = [i === n - a.last && 'wl', i === n - 1 && 'is-end', i === n - b.last && 'ml'].filter(Boolean).join(' ')
    return <li key={i} className={ends || undefined} style={{ '--s': a.span[i], '--s2': b.span[i] }}>{x}</li>
  })}</Tag>
}
