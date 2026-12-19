import Link from 'next/link'
import Logo from '@/components/Logo'
import { SITE, SOCIAL, whatsappLink, appLink } from '@/lib/site'
import { EXAMS } from '@/lib/exams'
import { PRACTICE_NAV } from '@/lib/nav'

const TRUST = [
  ['M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z', 'Secure payments'],
  ['M3 12a9 9 0 1 0 3-6.7M3 4v4h4', '24-hour refund'],
  ['M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5', 'GST invoice'],
] as const


const SOCIAL_ICONS: Record<string, string> = {
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01',
  Facebook: 'M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.5v-7.5H14l.5-3.5h-3V7.8c0-.9.5-1.3 1.3-1.3H15z',
}

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-help">
          <div>
            <p className="ft-help-h">Stuck on which pass to take?</p>
            <p className="ft-help-p">Talk to a person, in English or हिन्दी. We reply within one working day.</p>
          </div>
          <div className="ft-help-btns">
            <a className="ft-pill wa" href={whatsappLink('Hi Examstone, I need help.')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" /></svg>
              WhatsApp {SITE.phone}
            </a>
            <a className="ft-pill" href={`mailto:${SITE.email}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="ft-grid">
          <div className="ft-brand">
            <Link prefetch={false} className="logo" href="/"><Logo height={34} /></Link>
            <p>{SITE.tagline}</p>
            <ul className="ft-trust">
              {TRUST.map(([d, t]) => (
                <li key={t}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                  {t}
                </li>
              ))}
            </ul>
            <a className="btn btn-sun ft-cta" href={appLink('/signup')}>Register for free</a>
            <ul className="ft-social" aria-label="Examstone on social media">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener me" aria-label={`Examstone on ${s.name}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SOCIAL_ICONS[s.name]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="ft-h">Exams</h2>
            <ul className="ft-links">
              {EXAMS.map((e) => (
                <li key={e.slug}>
                  <Link prefetch={false} href={`/exams/${e.slug}/`}>
                    <i className={`dot ${e.status}`} aria-hidden="true" />{e.label}
                    {e.status === 'soon' && <em>Soon</em>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="ft-h">Practice</h2>
            <ul className="ft-links">
              {PRACTICE_NAV.map((p) => <li key={p.title}><Link prefetch={false} href={p.href}>{p.title}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="ft-h">Company</h2>
            <ul className="ft-links">
              <li><Link prefetch={false} href="/about/">About us</Link></li>
              <li><Link prefetch={false} href="/blog/">Blog</Link></li>
              <li><Link prefetch={false} href="/contact/">Contact us</Link></li>
              <li><a href={appLink('/login')}>Log in</a></li>
            </ul>
            <h2 className="ft-h ft-h2">Policies</h2>
            <ul className="ft-links">
              <li><Link prefetch={false} href="/terms/">Terms and conditions</Link></li>
              <li><Link prefetch={false} href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link prefetch={false} href="/refund-policy/">Refund and cancellation</Link></li>
              <li><Link prefetch={false} href="/shipping-policy/">Shipping and delivery</Link></li>
            </ul>
          </div>
        </div>

        <p className="ft-mark" aria-hidden="true">examstone<b>.</b></p>

        <div className="ft-legal">
          <span>© {new Date().getFullYear()} Examstone is a brand of {SITE.legalName}. GSTIN {SITE.gstin}</span>
          <span>Made in India for aspirants across India</span>
        </div>
        <p className="ft-disc">
          Examstone is an independent practice platform. It is not affiliated with any High Court, recruitment board or
          exam conducting body. Exam names are used only to describe what the practice material covers.
        </p>
      </div>
    </footer>
  )
}
