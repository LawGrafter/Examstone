import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Message sent',
  robots: { index: false },
}

export default function Thanks() {
  return (
    <>
      <Header />
      <main className="lg">
        <section className="pg-band pg-thanks">
          <div className="wrap">
            <h1>Message sent. Thank you.</h1>
            <p className="pg-lede">We reply within one working day. For anything urgent, message us on WhatsApp at {SITE.phone}.</p>
            <div className="xp-ctas">
              <Link className="btn btn-sun" href="/">Back to home</Link>
              <a className="btn btn-line" href={whatsappLink()}>Open WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
