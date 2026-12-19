'use client'

import Link from 'next/link'
import Logo from '@/components/Logo'
import { useEffect, useRef, useState } from 'react'
import { appLink, whatsappLink, SITE, SOCIAL, SOCIAL_ICONS } from '@/lib/site'
import { EXAMS } from '@/lib/exams'
import { PRACTICE_NAV } from '@/lib/nav'

type Menu = 'exams' | 'practice' | null

const Chevron = () => (
  <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
)
const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const COURT_ICON = 'M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z'

/** Transparent over the dark page band, solid once the page scrolls or a menu is open. */
export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid)
  const [open, setOpen] = useState<Menu>(null)
  const [drawer, setDrawer] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(solid || window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [solid])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setDrawer(false) } }
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [])

  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])

  // Hover opens menus only for a real mouse; touch uses taps.
  const hoverOpen = (m: Menu) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(m), 90)
  }
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(null), 180)
  }
  const close = () => { setOpen(null); setDrawer(false) }

  return (
    <header ref={ref} className={`top${scrolled || open || drawer ? ' solid' : ''}${open ? ' menu-open' : ''}`}>
      <div className="wrap">
        <Link prefetch={false} className="logo" href="/" aria-label="Examstone home" onClick={close}><Logo height={30} /></Link>

        <nav className="nav" aria-label="Main">
          <ul className="nav-list">
            <li className="has-mega" onPointerEnter={hoverOpen('exams')} onPointerLeave={hoverClose}>
              <button type="button" className="nav-btn" aria-expanded={open === 'exams'} aria-controls="mega-exams" onClick={() => setOpen(open === 'exams' ? null : 'exams')}>Exams <Chevron /></button>
              <div id="mega-exams" className={`mega${open === 'exams' ? ' on' : ''}`}>
                <div className="mega-in mega-exams">
                  <div>
                    <p className="mega-k">Choose your exam</p>
                    <ul className="mx-list">
                      {EXAMS.map((e) => (
                        <li key={e.slug}>
                          <Link prefetch={false} href={`/exams/${e.slug}/`} className="mx" onClick={close}>
                            <span className="mx-ic"><Icon d={COURT_ICON} size={20} /></span>
                            <span className="mx-t">
                              <small>{e.court}</small>
                              <b>{e.label}</b>
                              <span className="mx-tags">{e.includes.slice(0, 3).map((t) => <i key={t}>{t}</i>)}</span>
                            </span>
                            <span className={`mx-st ${e.status}`}>{e.status === 'live' ? (e.prices ? `From ₹${e.prices[0]}` : 'Live') : 'Coming soon'}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <aside className="mega-side">
                    <span className="ms-stamp" aria-hidden="true">50% OFF</span>
                    <p className="ms-h">Not sure which pass?</p>
                    <p className="ms-p">Tell us your post and we will tell you which papers to practise first.</p>
                    <ul className="ms-list">
                      <li>Hindi and English</li>
                      <li>AI credits included</li>
                      <li>No auto-renewal</li>
                    </ul>
                    <a className="btn btn-sun" href={whatsappLink('Hi, which Examstone pass should I take?')}>Ask on WhatsApp</a>
                    <Link prefetch={false} className="ms-link" href="/#exams" onClick={close}>Compare all passes</Link>
                  </aside>
                </div>
              </div>
            </li>

            <li className="has-mega" onPointerEnter={hoverOpen('practice')} onPointerLeave={hoverClose}>
              <button type="button" className="nav-btn" aria-expanded={open === 'practice'} aria-controls="mega-practice" onClick={() => setOpen(open === 'practice' ? null : 'practice')}>Practice <Chevron /></button>
              <div id="mega-practice" className={`mega${open === 'practice' ? ' on' : ''}`}>
                <div className="mega-in mega-practice">
                  <div>
                    <p className="mega-k">One objective paper, five kinds of written answer</p>
                    <ul className="mp-grid">
                      {PRACTICE_NAV.map((p) => (
                        <li key={p.title}>
                          <Link prefetch={false} href={p.href} className="mp" onClick={close}>
                            <span className="mp-ic"><Icon d={p.icon} /></span>
                            <span><b>{p.title}</b><small>{p.desc}</small></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link prefetch={false} className="ms-link mp-all" href="/practice/" onClick={close}>All practice sections</Link>
                  </div>
                  <aside className="mega-side mega-sheet">
                    <p className="sheet-score" aria-hidden="true">26/30</p>
                    <p className="ms-h">Marked in about a minute</p>
                    <p className="ms-p">Write an essay, précis or letter and get line-by-line notes, in English or हिन्दी.</p>
                    <a className="btn btn-sun" href={appLink('/signup')}>Write your first answer</a>
                  </aside>
                </div>
              </div>
            </li>

            <li><Link prefetch={false} className="nav-a" href="/about/" onClick={close}>About</Link></li>
            <li><Link prefetch={false} className="nav-a" href="/blog/" onClick={close}>Blog</Link></li>
            <li><Link prefetch={false} className="nav-a" href="/contact/" onClick={close}>Contact</Link></li>
          </ul>
          <div className="nav-cta">
            <span className="nav-social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener me" aria-label={`Examstone on ${s.name}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SOCIAL_ICONS[s.name]} /></svg>
                </a>
              ))}
            </span>
            <a className="nav-a" href={appLink('/login')}>Log in</a>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </nav>

        <button type="button" className={`burger${drawer ? ' x' : ''}`} aria-label={drawer ? 'Close menu' : 'Open menu'} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(!drawer)}>
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div id="drawer" className={`drawer${drawer ? ' on' : ''}`} aria-hidden={!drawer}>
        <div className="drawer-in">
          <details open>
            <summary>Exams</summary>
            {EXAMS.map((e) => (
              <Link prefetch={false} key={e.slug} href={`/exams/${e.slug}/`} className="dr-ex" onClick={close}>
                <b>{e.label}</b><span className={`mx-st ${e.status}`}>{e.status === 'live' ? (e.prices ? `From ₹${e.prices[0]}` : 'Live') : 'Soon'}</span>
              </Link>
            ))}
          </details>
          <details>
            <summary>Practice</summary>
            {PRACTICE_NAV.map((p) => <Link prefetch={false} key={p.title} href={p.href} className="dr-a" onClick={close}>{p.title}</Link>)}
          </details>
          <Link prefetch={false} className="dr-top" href="/about/" onClick={close}>About</Link>
          <Link prefetch={false} className="dr-top" href="/blog/" onClick={close}>Blog</Link>
          <Link prefetch={false} className="dr-top" href="/contact/" onClick={close}>Contact</Link>
          <div className="dr-cta">
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
            <a className="btn btn-line" href={appLink('/login')}>Log in</a>
          </div>
          <span className="dr-social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener me" aria-label={`Examstone on ${s.name}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={SOCIAL_ICONS[s.name]} /></svg>
                </a>
              ))}
            </span>
          <p className="dr-help">Help: <a href={whatsappLink()}>{SITE.phone}</a></p>
        </div>
      </div>
    </header>
  )
}
