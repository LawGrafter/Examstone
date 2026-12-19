'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { normalizeMobile, emailProblem, MOBILE_ERROR } from '@/lib/contact-rules.mjs'

type Errors = { phone?: string; email?: string }

/** Contact form with mobile and email checks. The server repeats the same checks (lib/contact-rules.mjs). */
export default function ContactForm({ topics }: { topics: readonly string[] }) {
  const [errors, setErrors] = useState<Errors>({})

  // If the server rejected the form (for example with JavaScript off), it sends ?error=phone or ?error=email.
  useEffect(() => {
    const e = new URLSearchParams(window.location.search).get('error')
    if (e === 'phone') setErrors({ phone: MOBILE_ERROR })
    if (e === 'email') setErrors({ email: 'Please enter a valid email address you use regularly.' })
  }, [])

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    const form = ev.currentTarget
    const phone = form.elements.namedItem('phone') as HTMLInputElement
    const email = form.elements.namedItem('email') as HTMLInputElement
    const next: Errors = {}
    const mobile = normalizeMobile(phone.value)
    if (!mobile) next.phone = MOBILE_ERROR
    const ep = emailProblem(email.value)
    if (ep) next.email = ep
    setErrors(next)
    if (next.phone || next.email) {
      ev.preventDefault()
      ;(next.phone ? phone : email).focus()
      return
    }
    phone.value = mobile as string
    email.value = email.value.trim()
  }

  const clear = (k: keyof Errors) => () => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }))

  return (
    <form id="message" className="ct-form" name="contact" method="POST" action="/contact/thanks/" onSubmit={onSubmit}>
      <p className="ct-hp"><label>Leave this empty <input name="company" tabIndex={-1} autoComplete="off" /></label></p>
      <h2>Send us a message</h2>
      <div className="ct-row">
        <label>Your name<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
        <label>
          Mobile number
          <span className={`ct-tel${errors.phone ? ' bad' : ''}`}>
            <b aria-hidden="true">+91</b>
            <input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required maxLength={14} placeholder="98765 43210"
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} onInput={clear('phone')} />
          </span>
          {errors.phone && <small className="ct-err" id="err-phone" role="alert">{errors.phone}</small>}
        </label>
      </div>
      <label>
        Email
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={errors.email ? 'bad' : undefined}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} onInput={clear('email')} />
        {errors.email && <small className="ct-err" id="err-email" role="alert">{errors.email}</small>}
      </label>
      <label>Topic
        <select name="topic" defaultValue={topics[0]}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Message<textarea name="message" rows={5} required minLength={5} maxLength={5000} placeholder="For payments, include the payment ID from your receipt." /></label>
      <button className="btn btn-sun" type="submit">Send message</button>
      <p className="ct-note">By sending, you agree to our <Link href="/privacy-policy/">privacy policy</Link>. We use your details only to reply.</p>
    </form>
  )
}
