'use client'

import { useState } from 'react'

export type Plan = { months: number; price: number; mrp: number; credits: number; couponOff?: number }

/** Plan selector for an exam page: pick 1, 2 or 3 months, see the price, go to checkout in the app. */
export default function PlanPicker({ plans, buyHref, signupHref, gatewayPercent }: { plans: Plan[]; buyHref: string; signupHref: string; gatewayPercent: number }) {
  const [sel, setSel] = useState(plans.length - 1)
  const p = plans[sel]
  return (
    <div className="pp">
      <div className="pp-list" role="radiogroup" aria-label="Choose a plan">
        {plans.map((pl, i) => (
          <button key={pl.months} type="button" role="radio" aria-checked={i === sel} className="pp-row" onClick={() => setSel(i)}>
            <span className="pp-name">{pl.months} month{pl.months > 1 ? 's' : ''}</span>
            <span className="pp-mrp"><s>₹{pl.mrp.toLocaleString('en-IN')}</s> {Math.round((1 - pl.price / pl.mrp) * 100)}% off</span>
            <span className="pp-price">₹{pl.price}</span>
            <span className="pp-sub">{pl.months > 1 ? `₹${Math.round(pl.price / pl.months)}/month` : 'Try it out'}</span>
            <span className="pp-cr">{pl.credits} <span className="pp-ai">AI </span>credits</span>
          </button>
        ))}
      </div>
      <div className="pp-total">
        <span>Offer price</span>
        <b><s>₹{p.mrp.toLocaleString('en-IN')}</s>₹{p.price}</b>
      </div>
      {p.couponOff ? <p className="pp-coupon"><b>Extra ₹{p.couponOff} off</b> on this plan with a coupon in the app.</p> : null}
      <p className="pp-note">You save ₹{(p.mrp - p.price).toLocaleString('en-IN')} on the original price. Plus {gatewayPercent}% payment gateway charge. No auto-renewal.</p>
      <a className="btn btn-sun pp-cta" href={buyHref}>Get the {p.months}-month pass</a>
      <a className="pp-free" href={signupHref}>Or register for free first</a>
    </div>
  )
}
