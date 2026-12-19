import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import ExamsCovered, { EXAMS_ABOUT } from '@/components/ExamsCovered'
import DoDont from '@/components/DoDont'
import { withSocial } from '@/lib/social'
import { SITE, appLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate } from '@/lib/updated'

/*
 * Practice page: letter writing. Every feature here exists in the Examstone app
 * (letter topics, writing screen, AI evaluation, result page, letter analytics). The five
 * criteria of 3 marks each match the app's practice rubric (lib/exam-marking-schemes.ts).
 */

const PATH = '/practice/letter-writing/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Official Letter Writing Practice with AI Marking',
  description:
    'Practise official letters and get them marked by AI on format, tone, clarity, purpose and structure in about a minute, with a model letter. ₹149 a month.',
  alternates: { canonical: PATH },
}, PATH)

/** The blocks of an official letter, in order (as checked by the app's format checklist). */
const BLOCKS = [
  ['From', 'Your name, post and address'],
  ['Date', 'The date of writing'],
  ['To', 'Designation and address of the officer'],
  ['Subject', 'One line saying what the letter is about'],
  ['Salutation', 'Respected Sir / Madam'],
  ['Body', '2–3 short paragraphs: request, details, closing request'],
  ['Closing', 'Thanking you, Yours faithfully'],
  ['Signature', 'Your name, and post if asked'],
] as const

const CRITERIA = [
  { k: 'Format', wants: 'All the blocks of an official letter, each on its own line and in the right order.', cls: 'a' },
  { k: 'Official tone', wants: 'Polite, respectful and formal court language from start to end.', cls: 'b' },
  { k: 'Clarity', wants: 'Short, clear sentences with correct spelling and grammar.', cls: 'c' },
  { k: 'Purpose', wants: 'The reader knows exactly what you are asking for and why, early in the letter.', cls: 'd' },
  { k: 'Structure', wants: 'A body in 2–3 short paragraphs: introduction or request, details, and closing request.', cls: 'a' },
]

const WRITING = [
  { t: 'Official letter topics', d: 'Legal and general court and government letter scenarios, like the ones exams set.', i: 'M3 6h18v12H3zM3 7l9 6 9-6' },
  { t: 'No hints, like the exam', d: 'You write every format block yourself on a blank page, exactly as you would in the exam hall.', i: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4' },
  { t: 'Exam timer', d: 'A countdown for the letter, and it submits itself when time ends.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { t: 'Word counter', d: 'A live word count you can hide when you want to practise without it.', i: 'M5 6h14M5 10h14M5 14h8M5 18h5' },
  { t: 'Check before you submit', d: 'A final confirmation, because like the exam, a submitted letter cannot be edited.', i: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
  { t: 'Phone or laptop', d: 'Write in the browser on any device. Nothing to install.', i: 'M5 4h14v12H5zM2 20h20M10 18h4' },
]

const RESULT = [
  { t: 'Your score, part by part', d: 'Marks for format, tone, clarity, purpose and structure, out of 15.' },
  { t: 'Format checklist', d: 'Each block ticked or flagged: From, Date, To, Subject, Salutation, Paragraphs and Signature.' },
  { t: 'Examiner’s feedback', d: 'A plain note for every criterion on why you got those marks.' },
  { t: 'What you did well, what to improve', d: 'Your strengths and the exact fixes for your next letter.' },
  { t: 'Spelling mistakes in red', d: 'Misspelt words are highlighted in your letter. Tap one to see the correct spelling.' },
  { t: 'Your letter vs the model', d: 'Your letter and a model official letter side by side, to see what to add or change.' },
  { t: 'Model official letter', d: 'A complete, well-formatted letter on the same topic to learn from.' },
  { t: 'Letter analytics', d: 'Score progress, category-wise performance and your attempt history.' },
]

const PHRASES = {
  use: [
    { t: 'I humbly request', d: 'Opens the request in the body, politely and directly.' },
    { t: 'Kindly grant / kindly consider', d: 'Asks the officer to act, without sounding demanding.' },
    { t: 'I shall be grateful', d: 'Closes the last paragraph on a courteous note.' },
    { t: 'Thanking you', d: 'Goes on its own line, just before the subscription.' },
    { t: 'Yours faithfully', d: 'The standard subscription for official letters.' },
  ],
  avoid: [
    { t: 'Contractions like I’m or can’t', d: 'Write them in full: I am, cannot, do not.' },
    { t: 'Casual words like hi, thanks, ok', d: 'Use Respected Sir/Madam and Thanking you instead.' },
    { t: 'Long sentences with many ideas', d: 'Keep to one idea per sentence, so the purpose stays clear.' },
    { t: 'Rude or emotional words', d: 'Stay polite and factual, even in a complaint.' },
    { t: 'Going over the word limit', d: 'Extra lines dilute the purpose and cost structure marks.' },
  ],
}

const FAQS: [string, string][] = [
  ['How is my letter marked on Examstone?', 'AI marks your letter on five criteria worth 3 marks each: format, official tone, clarity, purpose and structure, for a total of 15. You also get a format checklist and a model letter.'],
  ['What is the correct format of an official letter?', 'From (your address), Date, To (the officer’s designation and address), Subject, the salutation Respected Sir/Madam, a body of 2–3 short paragraphs, Thanking you, Yours faithfully, and your name. Each block goes on its own line, in this order.'],
  ['Which exams have letter writing?', 'Official letter writing is part of the descriptive paper in many court and government recruitment exams, usually for 5 to 15 marks.'],
  ['Do I get a model letter?', 'Yes. Every result includes a model official letter on the same topic, shown side by side with yours so you can see what to add or change.'],
  ['Are format hints shown while I write?', 'No. Like the exam, you write every block yourself on a blank page. The format checklist appears in your result, after you submit.'],
  ['How long does it take to get my marks?', 'Usually about a minute after you submit.'],
  ['How much does letter practice cost?', `Letter writing is available on its own for ₹${PRICE} a month. It is also included in the exam passes that have a letter paper. Registration is free.`],
  ['Is the AI marking the same as the real exam?', 'No. It is a practice guide built on the exam’s marking pattern, to show you what to improve. It is not an official result.'],
]

export default function LetterWritingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/` },
          { '@type': 'ListItem', position: 3, name: 'Letter writing', item: URL },
        ],
      },
      { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Official letter writing practice with AI marking', dateModified: UPDATED[PATH], inLanguage: 'en-IN', isPartOf: { '@id': `${SITE.url}/#website` }, publisher: { '@id': `${SITE.url}/#org` }, about: EXAMS_ABOUT },
      {
        '@type': 'HowTo',
        name: 'How to write an official letter for a court exam',
        step: BLOCKS.map(([n, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: d })),
      },
      {
        '@type': 'Product',
        name: 'Examstone letter writing practice',
        description: 'AI-marked official letter writing practice for court exams.',
        brand: { '@type': 'Brand', name: SITE.name },
        image: `${SITE.url}/og.png`,
        offers: { '@type': 'Offer', price: PRICE, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: URL, seller: { '@id': `${SITE.url}/#org` } },
      },
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="xp">
        {/* 1. Hero */}
        <section className="xp-hero">
          <div className="wrap xp-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/practice/">Practice</Link><span aria-hidden="true">/</span><span>Letter writing</span>
              </nav>
              <h1>Official letter writing, marked block by block</h1>
              <p className="xp-lede">Write a court or government letter on the clock and get it marked by AI on format, tone, clarity, purpose and structure in about a minute, with a model letter beside yours.</p>
              <div className="xp-status">
                <span className="st done">Format checklist</span>
                <span className="st next">₹{PRICE} a month</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#format">See the letter format</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Criteria marked</dt><dd>5</dd></div>
                <div><dt>Total marks</dt><dd>15</dd></div>
                <div><dt>Marked in</dt><dd>~1 min</dd></div>
                <div><dt>Per month</dt><dd>₹{PRICE}</dd></div>
              </dl>
            </div>

            <aside className="es-sheet lw-sheet" aria-label="Example of a marked official letter">
              <span className="es-score">13/15</span>
              <p className="lw-l">To<br />The Registrar General,<br />High Court of Delhi, New Delhi</p>
              <p className="lw-l"><b>Subject:</b> <u>Request for certified copy of order</u></p>
              <span className="es-note n1">Clear subject ✓</span>
              <p className="lw-l">Respected Sir,</p>
              <p className="es-p">I humbly request you to issue a certified copy of the order dated… <mark>I’m</mark> a party in the case.</p>
              <span className="es-note n2">No contractions, “I am”</span>
              <ul className="es-crit lw-crit">
                <li><span>Format</span><b>3/3</b></li>
                <li><span>Tone</span><b>2/3</b></li>
                <li><span>Clarity</span><b>3/3</b></li>
                <li><span>Purpose</span><b>3/3</b></li>
                <li><span>Structure</span><b>2/3</b></li>
              </ul>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is Examstone letter practice?</h2>
              <p className="xp-answer">
                Examstone letter practice lets you <strong>write an official letter online</strong> on a court or government topic and get it <strong>marked by AI out of 15</strong> on five criteria: format, official tone, clarity, purpose and structure. Every result includes a <strong>format checklist</strong> and a <strong>model letter</strong>.
              </p>
              <p className="xp-p">Format marks are the easiest marks in a descriptive paper, and the easiest to lose. A missing date line or the wrong closing costs marks even when the content is good, so practising the format until it is automatic is worth it.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Letter practice at a glance</caption>
                <tbody>
                  <tr><th scope="row">Topics</th><td>Legal and general court and government letters</td></tr>
                  <tr><th scope="row">Marking</th><td>5 criteria × 3 marks = 15</td></tr>
                  <tr><th scope="row">Criteria</th><td>Format, tone, clarity, purpose, structure</td></tr>
                  <tr><th scope="row">Time to result</th><td>About a minute</td></tr>
                  <tr><th scope="row">You get</th><td>Format checklist, feedback, model letter</td></tr>
                  <tr><th scope="row">Language</th><td>English</td></tr>
                  <tr><th scope="row">Price</th><td>₹{PRICE} a month, no auto-renewal</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Pricing */}
        <section className="xp-sec xp-mist" id="pricing">
          <div className="wrap">
            <div className="ep-card">
              <div className="ep-left">
                <span className="ep-tag">Letter writing pass</span>
                <h2>Get the format right every time, for ₹{PRICE} a month.</h2>
                <p>Buy letter writing on its own if that is the part you want to fix. It is also included in the exam passes that have a letter paper.</p>
                <ul className="ep-inc">
                  <li>All official letter topics</li>
                  <li>AI marking out of 15 on five criteria</li>
                  <li>Format checklist and model letter</li>
                  <li>Progress and category-wise analytics</li>
                </ul>
              </div>
              <div className="ep-right">
                <p className="ep-price"><b>₹{PRICE}</b><span>/ month</span></p>
                <p className="ep-note">One payment. No auto-renewal. 24-hour refund.</p>
                <a className="btn btn-sun" href={appLink('/signup')}>Register and unlock</a>
                <Link className="ep-link" href="/#exams">Or see the full exam passes</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Format */}
        <section className="xp-sec xp-navy" id="format">
          <div className="wrap">
            <h2 className="sec-h">The official letter format, block by block</h2>
            <p className="sec-sub">Every official letter needs these blocks, in this order, each on its own line. Your result ticks off each one.</p>
            <ol className="lw-blocks">
              {BLOCKS.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 5. Marking */}
        <section className="xp-sec" id="marking">
          <div className="wrap">
            <h2 className="sec-h">How your letter is marked</h2>
            <p className="sec-sub">Five criteria of 3 marks each, 15 marks in total.</p>
            <div className="marks-bar" role="img" aria-label="Letter marks: format 3, official tone 3, clarity 3, purpose 3, structure 3">
              {CRITERIA.map((c) => <span key={c.k} style={{ flexGrow: 3 }} className={`mb-${c.cls}`}><b>3</b><i>{c.k}</i></span>)}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Criterion</th><th scope="col">What the examiner wants</th><th scope="col">Marks</th></tr></thead>
                <tbody>
                  {CRITERIA.map((c) => <tr key={c.k}><td><b>{c.k}</b></td><td>{c.wants}</td><td className="num">3</td></tr>)}
                  <tr className="tot"><td colSpan={2}>Total</td><td className="num">15</td></tr>
                </tbody>
              </table>
            </div>
            <p className="xp-small">This is a practice rubric based on the exam pattern, not the official answer key.</p>
          </div>
        </section>

        {/* 6. While you write */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">While you write</h2>
            <p className="sec-sub">A blank page and a clock, just like the exam. The help comes after you submit.</p>
            <ul className="mt-feats es-feats lw-feats">
              {WRITING.map((f) => (
                <li key={f.t}>
                  <span className="mt-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={f.i} /></svg></span>
                  <b>{f.t}</b><span>{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Result */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">What you get after you submit</h2>
            <p className="sec-sub">A full report that shows exactly which block or phrase cost you marks.</p>
            <ol className="mt-after">
              {RESULT.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 8. Phrases */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Phrases that earn tone marks</h2>
            <p className="sec-sub">Official letters reward a polite, formal voice. Use these, and keep the casual ones out.</p>
            <DoDont
              doLabel="Use"
              dontLabel="Avoid"
              dos={PHRASES.use}
              donts={PHRASES.avoid}
              swap={{
                label: 'The same request, two ways',
                bad: 'Hi sir, I can’t come to office tomorrow as I’m not well, pls give me leave. Thanks.',
                good: 'Respected Sir, I humbly request you to grant me leave for one day, as I am unwell. Thanking you.',
              }}
            />
          </div>
        </section>

        <ExamsCovered practice="Letter writing practice" />

        <Reviews focus="Letter" title="What students say about their letters" />

        {/* 9. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Letter practice: questions answered</h2>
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
              <h2>Write your first letter today. See every block checked.</h2>
              <p>Registration is free. Letter writing for ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
