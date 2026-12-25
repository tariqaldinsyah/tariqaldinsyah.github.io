import { useEffect, useRef, useState } from 'react'
import { Img } from './ui'
import { useSettings } from '../lib/settings'

/* The real BayarAja screens, made clickable. Only the number, the amount and the totals are drawn on top.
   Sample data: the price is the amount plus Rp400, as on the original screen. Nothing typed here leaves the page. */
const amounts = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100]
const rp = (n) => `Rp${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}`

export default function TryBayarAja({ steps }) {
  const { t } = useSettings()
  const [at, setAt] = useState(0) // 0 to 3: the four screens, 4: paid
  const [far, setFar] = useState(0)
  const [number, setNumber] = useState('0811100998')
  const [k, setK] = useState(null)
  const [taps, setTaps] = useState(0)
  const [miss, setMiss] = useState('')
  const screen = useRef(null)
  const moved = useRef(false)
  const step = Math.min(at, 3)
  const go = (n) => { moved.current = true; setMiss(''); setTaps((v) => v + 1); setAt(n); setFar((v) => Math.max(v, n)) }
  const reset = () => { moved.current = true; setAt(0); setFar(0); setK(null); setTaps(0); setMiss('') }
  // the keyboard follows to the next screen
  useEffect(() => { if (moved.current) screen.current.querySelector('[data-next]')?.focus({ preventScroll: true }) }, [at])
  const next = () => {
    if (!/^08\d{8,11}$/.test(number)) return setMiss(t('Enter a number that starts with 08, 10 to 13 digits.'))
    if (k === null) return setMiss(t('Pick an amount first.'))
    go(2)
  }
  const wrong = (e) => { if (e.target === e.currentTarget && at === 0) setMiss(t('Tap Pulsa to start.')) }
  const name = k && `Telkomsel ${k}K Reguler`, price = k && rp(k * 1000 + 400)
  return (
    <div className="try">
      <div className="try-phone" ref={screen}>
        {steps.map((s, i) => <Img key={s} name={`bayaraja-step-${i + 1}`} alt="" loading={i ? 'lazy' : 'eager'} className={i === step ? 'now' : undefined} />)}
        <div className="try-ui" key={at} data-at={at} onClick={wrong}>
          {at === 0 && <button type="button" className="try-hot" data-next style={{ left: '9.5%', top: '45.9%', width: '16%', height: '10.8%' }} aria-label={t('Open Pulsa')} onClick={() => go(1)} />}
          {at > 0 && at < 4 && <button type="button" className="try-back" aria-label={t('Back')} onClick={() => go(at - 1)} />}
          {at === 1 && <>
            <input className="try-number" data-next type="text" inputMode="numeric" autoComplete="off" maxLength={13} value={number} aria-label={t('Phone number')} onChange={(e) => { setNumber(e.target.value.replace(/\D/g, '')); setMiss('') }} />
            <div className="try-amounts" role="group" aria-label={t('Amount')}>{amounts.map((n) => <button key={n} type="button" aria-pressed={k === n} onClick={() => { setK(n); setMiss(''); setTaps((v) => v + 1) }}><span>Telkomsel {n}K</span><b>{rp(n * 1000 + 400)}</b></button>)}</div>
            <button type="button" className="try-hot plain" style={{ left: '11%', top: '87.2%', width: '77.5%', height: '5.8%' }} aria-label="Lanjutkan" onClick={next} />
          </>}
          {at === 2 && <>
            <dl className="try-rows" style={{ top: '28.8%' }}><div><dt>Jenis Layanan</dt><dd>{name}</dd></div><div><dt>Nomor</dt><dd>{number}</dd></div><div className="sum"><dt>Total Pembayaran</dt><dd>{price}</dd></div></dl>
            <b className="try-total">{price}</b>
            <button type="button" className="try-hot plain" data-next style={{ left: '55%', top: '88%', width: '35%', height: '5.2%' }} aria-label="Pilih Pembayaran" onClick={() => go(3)} />
          </>}
          {at >= 3 && <>
            <b className="try-saldo">Rp120.400.000</b>
            <dl className="try-rows" style={{ top: '35.7%' }}><div><dt>Jenis Layanan</dt><dd>{name}</dd></div><div><dt>Nomor</dt><dd>{number}</dd></div><div className="sum"><dt>Total Pembayaran</dt><dd>{price}</dd></div></dl>
            <dl className="try-rows" style={{ top: '55.8%' }}><div><dt>Total Bayar</dt><dd>{price}</dd></div><div><dt>Biaya Transaksi</dt><dd>Rp0</dd></div><div><dt>Diskon</dt><dd>-Rp0</dd></div><div className="sum"><dt>Total Tagihan</dt><dd>{price}</dd></div></dl>
            {at === 3 && <button type="button" className="try-hot plain" data-next style={{ left: '11%', top: '87.2%', width: '77.5%', height: '6.2%' }} aria-label="Bayar" onClick={() => go(4)} />}
          </>}
        </div>
      </div>
      <div className="try-side">
        <ol className="sf-steps">{steps.map((s, i) => <li key={s} className={i === at ? 'now' : i < at ? 'done' : undefined}><button type="button" disabled={i > far || at === 4} onClick={() => { setMiss(''); setAt(i) }}><span className="num">{i + 1}</span><span>{t(s)}</span></button></li>)}</ol>
        <p className="try-say" role="status">{at === 4 ? <><b>{t('Done in 4 screens and')} {taps} {t('taps.')}</b> {t('In the real app a PIN comes next.')}</> : miss || (at === 0 ? t('Try it: tap Pulsa on the phone.') : at === 1 ? t('Change the number if you like, then pick an amount.') : at === 2 ? t('Check the order, then go to payment.') : t('Pay with Saldo.'))}</p>
        {at > 0 && <button type="button" className="pill-line" onClick={reset} data-next={at === 4 ? '' : undefined}>{t('Start again')}</button>}
        <p className="try-note">{t('Original screens with sample data.')}</p>
      </div>
    </div>
  )
}
