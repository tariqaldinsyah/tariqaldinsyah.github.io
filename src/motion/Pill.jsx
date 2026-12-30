import { Link } from 'react-router-dom'
import { useReducedMotion, useSpring } from 'motion/react'
import * as m from 'motion/react-m'

const MLink = m.create(Link)
const spring = { stiffness: 260, damping: 18, mass: .5 }

/* Button (the Kokonut UI idea): leans toward the pointer, the label rolls, and it presses in. */
export default function Pill({ to, solid, children, ...rest }) {
  const still = useReducedMotion()
  const x = useSpring(0, spring), y = useSpring(0, spring)
  const Tag = to ? MLink : m.a
  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * .22)
    y.set((e.clientY - r.top - r.height / 2) * .3)
  }
  return (
    <Tag className={`pill${solid ? ' pill-solid' : ''}`} {...(to ? { to } : {})} style={{ x, y }} whileTap={still ? undefined : { scale: .96 }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} {...rest}>
      <span className="roll"><span data-label={children}>{children}</span></span>
      <span className="pill-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M8.500 7H17v8.500" /></svg></span>
    </Tag>
  )
}
