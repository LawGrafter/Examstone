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
 * Practice page: précis writing. Every feature here exists in the Examstone app
 * (passages, writing screen with target-length meter and title box, AI evaluation, result page).
 * The four criteria (10/8/7/5 = 30) match the app's practice rubric (lib/exam-marking-schemes.ts).
 * Keep exam names out of the page text; they are listed only in <ExamsCovered />.
 */

const PATH = '/practice/precis-writing/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Précis Writing Practice with Samples and Answers',
  description:
    'Précis writing practice with exam passages and model answers. AI checks main ideas, word limit and copied lines. For court and government exam papers.',
  alternates: { canonical: PATH },
}, PATH)

const HOW = [
  ['Read the passage twice', 'First for the meaning, then to find what it is mainly about.'],
  ['Underline 3–5 main points', 'Leave out examples, quotes, figures and repetition.'],
  ['Write about a third', 'Put the main points in your own words, in roughly one third of the passage length.'],
  ['Add a 2–6 word title', 'Ask what the passage is mainly about, and say it in a few words. Do not copy a sentence.'],
] as const

const CRITERIA = [
  { k: 'Core ideas', wants: 'All the key points of the passage, without minor details, examples or figures.', m: 10, cls: 'a' },
  { k: 'Conciseness', wants: 'The right length: about a third of the passage, reduced in proportion.', m: 8, cls: 'b' },
  { k: 'Clarity and grammar', wants: 'Your own words, in simple formal English with correct grammar and spelling.', m: 7, cls: 'c' },
  { k: 'Suitable title', wants: 'A short title of 2–6 words that captures the central idea.', m: 5, cls: 'd' },
]

const WRITING = [
  { t: 'Exam-style passages', d: 'Choose from passages written like the ones in descriptive papers.', i: 'M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h4z' },
  { t: 'Passage beside your answer', d: 'The original passage stays on screen while you write, as on the exam paper.', i: 'M3 4h8v16H3zM13 4h8v16h-8z' },
  { t: 'Target-length meter', d: 'A word counter with a green band for the target length, so you know when to stop.', i: 'M4 12h16M4 12v-2M20 12v-2M9 12v-4M15 12v-4' },
  { t: 'Title box', d: 'A separate field for your 2–6 word title, because the title carries its own marks.', i: 'M4 7V5h16v2M9 19h6M12 5v14' },
  { t: 'Exam timer', d: 'A countdown that submits your précis when time ends. Hide the counter to practise without it.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { t: 'Phone or laptop', d: 'Write in the browser on any device. Nothing to install.', i: 'M5 4h14v12H5zM2 20h20M10 18h4' },
]

const RESULT = [
  { t: 'Your score, part by part', d: 'Marks for core ideas, conciseness, clarity and title, out of 30.' },
  { t: 'Four examiner cards', d: 'For each criterion: what is checked, how you did, and how to improve.' },
  { t: 'Copied lines flagged', d: 'If you lifted wording from the passage, it is caught. A précis must be in your own words.' },
  { t: 'Your length vs the target', d: 'See your word count against the target range for the passage.' },
  { t: 'Mistakes in red', d: 'Spelling and grammar mistakes are highlighted. Tap one to see the correction.' },
  { t: 'Your précis vs the model', d: 'Your précis and a model précis side by side, to see what to keep, cut or add.' },
  { t: 'Model précis', d: 'A short, focused précis of the same passage, with a fitting title.' },
  { t: 'What to focus on next', d: 'What you did well, and the one thing to fix in your next attempt.' },
]

const DO = [
  { t: 'Find the main idea first', d: 'Ask what the whole passage is about before you write a word.' },
  { t: 'Write in your own words', d: 'Rephrase every point. Lifted lines cost language and conciseness marks.' },
  { t: 'Keep it to about a third', d: 'Stay inside the green band on the word counter.' },
  { t: 'Use formal, simple English', d: 'Short, clear sentences in the third person.' },
  { t: 'Add a 2–6 word title', d: 'The title carries 5 marks on its own.' },
]
const DONT = [
  { t: 'Copy lines from the passage', d: 'Even one lifted sentence is flagged in your result.' },
  { t: 'Keep examples, quotes or figures', d: 'They are details, not main ideas. Leave them out.' },
  { t: 'Add your own opinion', d: 'A précis reports the passage. It does not argue with it.' },
  { t: 'Go far over the length', d: 'A précis twice the target size loses conciseness marks.' },
  { t: 'Use a sentence as the title', d: 'A full line from the passage loses the title marks.' },
]

const FAQS: [string, string][] = [
  ['What is a précis?', 'A précis is a short summary of a passage in your own words, usually about one third of its length, that keeps all the main ideas and leaves out examples and repetition. It has a short title.'],
  ['How long should a précis be?', 'Usually about one third of the passage. Examstone shows the target range for each passage as a green band on the word counter.'],
  ['How is my précis marked on Examstone?', 'AI marks it out of 30 on four criteria: core ideas (10), conciseness (8), clarity and grammar (7) and a suitable title (5). You also see copied lines, your length against the target and a model précis.'],
  ['Does Examstone catch copied sentences?', 'Yes. Wording copied from the passage is flagged in your result, because a précis must be written in your own words.'],
  ['How long should the title be?', 'Two to six words that capture the central idea of the passage. Do not copy a sentence from the passage as the title.'],
  ['How long does it take to get my marks?', 'Usually about a minute after you submit.'],
  ['How much does précis practice cost?', `Précis writing is available on its own for ₹${PRICE} a month. It is also included in the exam passes that have a précis paper. Registration is free.`],
  ['Is the AI marking the same as the real exam?', 'No. It is a practice guide built on the exam’s marking pattern, to show you what to improve. It is not an official result.'],
]

export default function PrecisWritingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/` },
          { '@type': 'ListItem', position: 3, name: 'Précis writing', item: URL },
        ],
      },
      { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Précis writing practice with AI marking', dateModified: UPDATED[PATH], inLanguage: 'en-IN', isPartOf: { '@id': `${SITE.url}/#website` }, publisher: { '@id': `${SITE.url}/#org` }, about: EXAMS_ABOUT },
      { '@type': 'HowTo', name: 'How to write a précis', step: HOW.map(([n, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: d })) },
      {
        '@type': 'Product',
        name: 'Examstone précis writing practice',
        description: 'AI-marked précis writing practice for court and government exams.',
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/practice/">Practice</Link><span aria-hidden="true">/</span><span>Précis writing</span>
              </nav>
              <h1>Précis writing practice that catches every copied line</h1>
              <p className="xp-lede">Cut an exam-style passage to a third, in your own words, with a title. AI marks your main ideas, length, language and title in about a minute and shows you a model précis.</p>
              <div className="xp-status">
                <span className="st done">Target-length meter</span>
                <span className="st next">₹{PRICE} a month</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#how">How to write a précis</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Criteria marked</dt><dd>4</dd></div>
                <div><dt>Total marks</dt><dd>30</dd></div>
                <div><dt>Marked in</dt><dd>~1 min</dd></div>
                <div><dt>Per month</dt><dd>₹{PRICE}</dd></div>
              </dl>
            </div>

            <aside className="es-sheet pw-sheet" aria-label="Example of a marked précis">
              <span className="es-score">24/30</span>
              <p className="pw-t"><span>Title</span>Lok Adalats: justice by consent</p>
              <p className="es-p">Lok Adalats settle disputes such as accident claims and family matters quickly, without court fees. <mark>Its award is final and binding on both parties.</mark> Settlement by agreement preserves relationships, though haste may push weaker parties into unfair deals.</p>
              <span className="es-note n2">Copied line, rewrite it</span>
              <div className="pw-meter" aria-hidden="true">
                <span className="pw-band" /><span className="pw-fill" />
              </div>
              <p className="pw-ml"><span>Your précis: 38 words</span><span>Target: 35–45</span></p>
              <ul className="es-crit">
                <li><span>Core ideas</span><b>9/10</b></li>
                <li><span>Conciseness</span><b>7/8</b></li>
                <li><span>Clarity</span><b>4/7</b></li>
                <li><span>Title</span><b>4/5</b></li>
              </ul>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is Examstone précis practice?</h2>
              <p className="xp-answer">
                Examstone précis practice gives you an <strong>exam-style passage</strong> to reduce to about a third, in your own words, with a short title. AI <strong>marks it out of 30</strong> on core ideas, conciseness, clarity and title, <strong>flags lines copied</strong> from the passage, and shows a <strong>model précis</strong>.
              </p>
              <p className="xp-p">Précis is the paper where good students lose easy marks: a précis that is too long, a sentence lifted from the passage, or a title that is a full line. Each of these is checked separately, so you know exactly which habit to fix.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Précis practice at a glance</caption>
                <tbody>
                  <tr><th scope="row">Passages</th><td>Exam-style passages to choose from</td></tr>
                  <tr><th scope="row">Marking</th><td>4 criteria, 30 marks</td></tr>
                  <tr><th scope="row">Length</th><td>Target range shown on a live meter</td></tr>
                  <tr><th scope="row">Checks</th><td>Copied lines, length, grammar and title</td></tr>
                  <tr><th scope="row">You get</th><td>Feedback cards and a model précis</td></tr>
                  <tr><th scope="row">Time to result</th><td>About a minute</td></tr>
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
                <span className="ep-tag">Précis writing pass</span>
                <h2>Write shorter, sharper précis for ₹{PRICE} a month.</h2>
                <p>Buy précis writing on its own if that is the part you want to fix. It is also included in the exam passes that have a précis paper.</p>
                <ul className="ep-inc">
                  <li>All exam-style passages</li>
                  <li>AI marking out of 30 on four criteria</li>
                  <li>Copied-line and length checks</li>
                  <li>Model précis for every passage</li>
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

        {/* 4. How to write */}
        <section className="xp-sec xp-navy" id="how">
          <div className="wrap">
            <h2 className="sec-h">How to write a précis, in four steps</h2>
            <p className="sec-sub">The method the model précis follows, and the one your marks reward.</p>
            <ol className="lw-blocks pw-how">
              {HOW.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 5. Marking */}
        <section className="xp-sec" id="marking">
          <div className="wrap">
            <h2 className="sec-h">How your précis is marked</h2>
            <p className="sec-sub">Four criteria, 30 marks in total. Each is checked on its own, so you see exactly where marks went.</p>
            <div className="marks-bar" role="img" aria-label="Précis marks: core ideas 10, conciseness 8, clarity and grammar 7, title 5">
              {CRITERIA.map((c) => <span key={c.k} style={{ flexGrow: c.m }} className={`mb-${c.cls}`}><b>{c.m}</b><i>{c.k}</i></span>)}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Criterion</th><th scope="col">What the examiner wants</th><th scope="col">Marks</th></tr></thead>
                <tbody>
                  {CRITERIA.map((c) => <tr key={c.k}><td><b>{c.k}</b></td><td>{c.wants}</td><td className="num">{c.m}</td></tr>)}
                  <tr className="tot"><td colSpan={2}>Total</td><td className="num">30</td></tr>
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
            <p className="sec-sub">The passage on one side, your précis on the other, and a meter that tells you when to stop.</p>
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
            <p className="sec-sub">Every précis comes back with the reasons for each mark, not just a total.</p>
            <ol className="mt-after">
              {RESULT.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 8. Do / don't */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Précis dos and don’ts</h2>
            <p className="sec-sub">The habits that separate a 15 from a 25.</p>
            <DoDont
              dos={DO}
              donts={DONT}
              swap={{
                label: 'One sentence, cut down',
                bad: 'The Lok Adalat, which is a forum where disputes pending in courts or at the pre-litigation stage are settled amicably, has been given statutory status under the Legal Services Authorities Act.',
                good: 'Lok Adalats settle court and pre-court disputes by agreement, with legal backing.',
              }}
            />
          </div>
        </section>

        <ExamsCovered practice="Précis writing practice" />

        <Reviews focus="Précis" title="What students say about their précis" />

        {/* 9. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Précis practice: questions answered</h2>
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
              <h2>Write your first précis today. See every copied line caught.</h2>
              <p>Registration is free. Précis writing for ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
