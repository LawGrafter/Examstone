'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { MRP, COUPON_OFF } from '@/lib/exams'

const LABELS = ['1M', '2M', '3M']
const PERIOD = ['/ month', '/ 2 months', '/ 3 months']

/** Price stub on an exam pass card, with a 1, 2 or 3 month switch. */
export default function PassPrice({ prices, href }: { prices: [number, number, number]; href: string }) {
  const [m, setM] = useState(0)
  const perMonth = Math.round(prices[m] / (m + 1))
  const off = Math.round((1 - prices[m] / MRP[m]) * 100)
  const stamp = useRef<HTMLParagraphElement>(null)
  const seen = useRef(false)
  const play = () => {
    const el = stamp.current
    if (!el) return
    el.classList.remove('stamped'); void el.offsetWidth; el.classList.add('stamped')
  }
  // Stamp once when the card scrolls into view, then again on every 1M/2M/3M change.
  useEffect(() => {
    const el = stamp.current
    if (!el) return
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !seen.current) { seen.current = true; play(); io.disconnect() }
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (seen.current) play() }, [m])
  return (
    <div className="stub-grid">
      <div className="sg-price">
        <small>Pass for {m + 1} month{m ? 's' : ''}</small>
        <p className="eprice">₹{prices[m]}<s>₹{MRP[m].toLocaleString('en-IN')}</s><span>{PERIOD[m]}</span></p>
      </div>
      <p ref={stamp} className="sg-off" aria-label={`${off}% off`}><b>{off}%</b><span>OFF</span></p>
      <div className="mswitch" role="group" aria-label="Pass duration">
        {LABELS.map((l, i) => (
          <button key={l} type="button" aria-pressed={i === m} aria-label={`${l}, ${i + 1} month${i ? 's' : ''}`} onClick={() => setM(i)}>{l}</button>
        ))}
      </div>
      <Link className="btn btn-sun" href={href}>View more details</Link>
      <p className="stub-note">
        {COUPON_OFF[m + 1] ? <><b>Extra ₹{COUPON_OFF[m + 1]} off</b> with a coupon in the app. ₹{perMonth} a month.</> : <>One payment, no auto-renewal. <b>Extra off</b> on 2 and 3 months.</>}
      </p>
    </div>
  )
}
