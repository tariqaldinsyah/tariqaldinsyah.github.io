/* Visitor counts with GoatCounter: no cookies, no personal data. Fill in the account code to switch it on. */
const CODE = 'aldinsyah'
const live = CODE && typeof location !== 'undefined' && location.hostname === 'tariqaldinsyah.github.io'

if (live) {
  window.goatcounter = { no_onload: true }
  const s = document.createElement('script')
  s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`
  s.onload = () => queue.splice(0).forEach((v) => window.goatcounter.count(v))
  document.head.append(s)
}
const queue = []
const send = (v) => { if (!live) return; if (window.goatcounter?.count) window.goatcounter.count(v); else queue.push(v) }
export const countPage = (path) => send({ path })
export const countEvent = (name) => send({ path: name, title: name, event: true })
