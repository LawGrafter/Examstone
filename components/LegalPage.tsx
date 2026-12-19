import Link from 'next/link'
import type { ReactNode } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export type LegalSection = { id: string; h: string; body: ReactNode }

/** Shared layout for policy pages: title band, key points, then the full text with a contents list. */
export default function LegalPage({
  title,
  lede,
  updated,
  facts,
  sections,
}: {
  title: string
  lede: string
  updated: string
  facts?: [value: string, label: string][]
  sections: LegalSection[]
}) {
  return (
    <>
      <Header />
      <main className="lg">
        <section className="pg-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span>
            </nav>
            <h1>{title}</h1>
            <p className="pg-lede">{lede}</p>
            <p className="pg-upd">Last updated {updated}</p>
          </div>
        </section>

        {facts && (
          <div className="wrap">
            <ul className="lg-facts" aria-label="Key points">
              {facts.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}
            </ul>
          </div>
        )}

        <div className="wrap lg-grid">
          <nav className="lg-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ol>
          </nav>
          <article className="lg-body">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.h}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
