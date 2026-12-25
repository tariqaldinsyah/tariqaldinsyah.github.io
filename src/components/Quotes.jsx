import { quotes, slots } from '../content/quotes'
import { useSettings } from '../lib/settings'
import { Words } from '../motion/text'

const draft = import.meta.env.VITE_DRAFT === '1'

export default function Quotes() {
  const { t, lang } = useSettings()
  if (!quotes.length && !draft) return null
  return (
    <section id="quotes" className="band"><div className="wrap">
      <h2><Words>{t('What people I work with say')}</Words></h2>
      <ul className="quotes">
        {quotes.map((q) => <li className="card" key={q.name}><blockquote>{q.text[lang]}</blockquote><p><b>{q.name}</b>{q.role[lang]}</p></li>)}
        {!quotes.length && slots.map(([en, id]) => <li className="card empty" key={en}><blockquote>{lang === 'id' ? 'Menunggu kutipan asli. 2 atau 3 kalimat tentang hasil kerja, bukan pujian umum.' : 'Waiting for a real quote. 2 or 3 sentences about the work, not general praise.'}</blockquote><p><b>{lang === 'id' ? 'Nama' : 'Name'}</b>{lang === 'id' ? id : en}</p></li>)}
      </ul>
    </div></section>
  )
}
