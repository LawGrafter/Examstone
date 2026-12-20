import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import ExamsCovered, { EXAMS_ABOUT } from '@/components/ExamsCovered'
import { withSocial } from '@/lib/social'
import { SITE, appLink } from '@/lib/site'
import { PRACTICE_NAV } from '@/lib/nav'
import { UPDATED, REVIEWER, shortDate } from '@/lib/updated'

/* Practice hub: one page that links every practice section. Keep the text exam-neutral. */

const PATH = '/practice/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Descriptive Paper and Mock Test Practice Online',
  description:
    'Practise the descriptive paper and objective test of court and government exams: mock tests, essay, précis, letter, comprehension and translation.',
  alternates: { canonical: PATH },
}, PATH)

const ROWS: [string, string, string, string][] = [
  ['Mock tests', 'Objective paper in the TCS iON interface', 'Auto-scored, section by section', 'Analysis and explanations'],
  ['Essay writing', 'Write an essay on the clock', 'AI, on 4 criteria', 'Feedback and a model essay'],
  ['Précis writing', 'Cut a passage to a third, with a title', 'AI, on 4 criteria', 'Copied lines flagged, model précis'],
  ['Letter writing', 'Write an official letter', 'AI, on 5 criteria', 'Format checklist, model letter'],
  ['Comprehension', 'Answer timed questions on a passage', 'Auto-scored', 'Explanation for every question'],
  ['Translation', 'Hindi to English or English to Hindi', 'AI, on 3 criteria', 'Red-marked words, correct translation'],
]

const FAQS: [string, string][] = [
  ['What practice sections does Examstone have?', 'Six: mock tests for the objective paper, and essay, précis, letter, comprehension and Hindi–English translation for the descriptive paper.'],
  ['Can I buy one practice section on its own?', `Yes. Each section is available on its own for ₹${PRICE} a month. The exam passes include the sections that match that exam’s papers.`],
  ['How are written answers marked?', 'Essay, précis, letter and translation answers are marked by AI on the exam’s criteria in about a minute, with feedback on every criterion and a model answer.'],
  ['Does it work on a phone?', 'Yes. Every practice section works in the browser on phones, tablets and laptops. Nothing to install.'],
  ['Is registration free?', 'Yes. Registration is free, and you pay only for the section or exam pass you choose. There is no auto-renewal.'],
]

export default function PracticeHub() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: URL },
        ],
      },
      {
        '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: 'Examstone practice sections', inLanguage: 'en-IN',
        dateModified: UPDATED[PATH], isPartOf: { '@id': `${SITE.url}/#website` }, publisher: { '@id': `${SITE.url}/#org` }, about: EXAMS_ABOUT,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: PRACTICE_NAV.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE.url}${p.href}` })),
        },
      },
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="xp">
        <section className="xp-hero ph-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Practice</span>
            </nav>
            <h1>Practise every paper, one section at a time</h1>
            <p className="xp-lede">The objective paper in the real exam interface, and five kinds of written answer marked by AI in about a minute. Pick the section you need, from ₹{PRICE} a month.</p>
            <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
            <ul className="ph-grid">
              {PRACTICE_NAV.map((p) => (
                <li key={p.href}>
                  <Link prefetch={false} href={p.href} className="ph-card">
                    <span className="mt-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon} /></svg></span>
                    <b>{p.title}</b>
                    <span>{p.desc}</span>
                    <em>₹{PRICE} a month <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">The six sections side by side</h2>
            <p className="sec-sub">What you do in each, how it is marked, and what you get back.</p>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Section</th><th scope="col">What you do</th><th scope="col">Marking</th><th scope="col">You get</th></tr></thead>
                <tbody>
                  {ROWS.map(([a, b, c, d], i) => <tr key={a}><td><Link prefetch={false} href={PRACTICE_NAV.find((p) => p.title === a)?.href ?? PATH}><b>{a}</b></Link></td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}
                </tbody>
              </table>
            </div>
            <p className="xp-small">Prefer everything for one exam? <Link href="/#exams">See the exam passes</Link>.</p>
          </div>
        </section>

        <ExamsCovered practice="Examstone practice" />

        <Reviews title="What students say about Examstone practice" />

        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Practice sections: questions answered</h2>
              <p className="sec-sub">Still unsure? Message us on WhatsApp at {SITE.phone}.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>Start with the section that costs you the most marks.</h2>
              <p>Registration is free. Each section ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
