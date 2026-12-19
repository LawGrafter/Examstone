import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact Examstone: email ${SITE.email}, call or WhatsApp ${SITE.phone}. Help with passes, payments, refunds and your account.`,
  alternates: { canonical: '/contact/' },
}

const TOPICS = ['Buying a pass', 'Payment or refund', 'Login or account', 'Mock tests or AI marking', 'Something else']

export default function Contact() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE.url}/contact/`,
    mainEntity: {
      '@type': 'Organization',
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      email: SITE.email,
      contactPoint: [{ '@type': 'ContactPoint', telephone: `+${SITE.phoneRaw}`, email: SITE.email, contactType: 'customer support', areaServed: 'IN', availableLanguage: ['English', 'Hindi'] }],
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="lg">
        <section className="pg-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Contact us</span>
            </nav>
            <h1>Talk to the Examstone team</h1>
            <p className="pg-lede">Questions about a pass, a payment, a refund or your account? Message us in English or हिन्दी. We reply within one working day, usually much sooner.</p>
          </div>
        </section>

        <div className="wrap">
          <ul className="ct-ways">
            <li>
              <a href={whatsappLink('Hi Examstone, I have a question.')}>
                <span className="ct-ic wa" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" /></svg>
                </span>
                <b>WhatsApp</b><span>{SITE.phone}</span><em>Fastest reply</em>
              </a>
            </li>
            <li>
              <a href={`tel:+${SITE.phoneRaw}`}>
                <span className="ct-ic call" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                </span>
                <b>Call</b><span>{SITE.phone}</span><em>Working days</em>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <span className="ct-ic mail" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
                </span>
                <b>Email</b><span>{SITE.email}</span><em>Reply within one working day</em>
              </a>
            </li>
          </ul>

          <div className="ct-grid">
            <form className="ct-form" name="contact" method="POST" action="/contact/thanks/">
              <input type="hidden" name="form-name" value="contact" />
              <p className="ct-hp"><label>Leave this empty <input name="company" tabIndex={-1} autoComplete="off" /></label></p>
              <h2>Send us a message</h2>
              <div className="ct-row">
                <label>Your name<input name="name" required autoComplete="name" /></label>
                <label>Mobile number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Optional" /></label>
              </div>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Topic
                <select name="topic" defaultValue={TOPICS[0]}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
              </label>
              <label>Message<textarea name="message" rows={5} required placeholder="For payments, include the payment ID from your receipt." /></label>
              <button className="btn btn-sun" type="submit">Send message</button>
              <p className="ct-note">By sending, you agree to our <Link href="/privacy-policy/">privacy policy</Link>. We use your details only to reply.</p>
            </form>

            <aside className="ct-side">
              <div className="ct-box">
                <h2>Business details</h2>
                <dl>
                  <div><dt>Brand</dt><dd>{SITE.name}</dd></div>
                  <div><dt>Legal name</dt><dd>{SITE.legalName}</dd></div>
                  <div><dt>GSTIN</dt><dd>{SITE.gstin}</dd></div>
                  <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
                  <div><dt>Phone</dt><dd><a href={`tel:+${SITE.phoneRaw}`}>{SITE.phone}</a></dd></div>
                </dl>
              </div>
              <div className="ct-box ct-quick">
                <h2>Quick answers</h2>
                <ul>
                  <li><Link href="/refund-policy/">How do refunds work?</Link><span>Ask within 24 hours of paying.</span></li>
                  <li><Link href="/shipping-policy/">When do I get access?</Link><span>Instantly after payment.</span></li>
                  <li><Link href="/#faq">Common questions</Link><span>Hindi answers, devices, exams covered.</span></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
