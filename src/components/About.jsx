import { useEffect, useRef, useState } from 'react'
import Education from './Education'
import PixelPortrait from './PixelPortrait'
import { Img } from './ui'
import { useSettings } from '../lib/settings'
import { develop } from '../motion/develop'
import { Words } from '../motion/text'
import { about, won } from '../content/site'

function Won({ id }) {
  const { lang } = useSettings()
  const cover = useRef(null), { photo, alt, focus } = won[id]
  useEffect(() => develop(cover.current.previousSibling, cover.current, { focus, delay: 60 }), [focus])
  return <div className="won"><Img name={photo} alt={alt[lang]} loading="eager" style={{ objectPosition: focus }} /><canvas ref={cover} aria-hidden="true" /></div>
}

/* A short story in the first person. Pointing at the marked words, or tapping them, puts their photo in place of the portrait. */
export default function About() {
  const { t, lang } = useSettings()
  const [over, setOver] = useState(null), [kept, keep] = useState(null), on = over ?? kept
  return (
    <div className="wrap about">
      <PixelPortrait alt="Tariq Aldinsyah">{/* fetched when the section comes close, so a photo is there at once */}{Object.values(won).map(({ photo }) => <Img key={photo} name={photo} alt="" className="won-wait" />)}{on && <Won key={on} id={on} />}</PixelPortrait>
      <div>
        <h2><Words>{t('Hi, I’m Aldin.')}</Words></h2>
        {about.map((p) => <p key={p.en[0]}>{p[lang].map((s) => typeof s === 'string' ? s : (
          <button key={s[1]} type="button" className="won-link" aria-pressed={kept === s[1]} data-on={on === s[1] ? '' : undefined} onClick={() => keep(kept === s[1] ? null : s[1])}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOver(s[1]) }} onPointerLeave={() => setOver(null)}>{s[0]}</button>
        ))}</p>)}
      </div>
      <Education />
    </div>
  )
}
