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
 * Practice page: reading comprehension. Every feature here exists in the Examstone app
 * (legal and general passages, objective questions, question palette, timer with auto-submit,
 * result with answer grid, question-by-question review with explanations, analytics).
 * Keep exam names out of the page text; they are listed only in <ExamsCovered />.
 */

const PATH = '/practice/comprehension/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Comprehension Practice for Court and Govt Exams',
  description:
    'Reading comprehension practice for court and government exams: legal and general passages, timed questions, instant score and the line behind every answer.',
  alternates: { canonical: PATH },
}, PATH)

const STEPS = [
  ['Pick a passage', 'Choose a legal or general passage from the list.'],
  ['Answer against the timer', 'The passage sits beside the questions. Jump between questions from the palette.'],
  ['Submit, or let time run out', 'Your answers are submitted when the timer ends.'],
  ['Review every question', 'See your answer, the correct one and where it is in the passage.'],
] as const

const TEST = [
  { t: 'Legal and general passages', d: 'Passages on law and courts alongside general topics, as in the exam.', i: 'M12 3v18M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z' },
  { t: 'Passage beside the questions', d: 'Read and answer on one screen, without scrolling back and forth.', i: 'M3 4h8v16H3zM13 4h8v16h-8z' },
  { t: 'Question palette', d: 'Numbered buttons show what you have answered. Tap one to jump to it.', i: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { t: 'Exam timer', d: 'A countdown that submits your answers when time ends.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { t: 'Exam-style questions', d: 'Objective questions that need close reading, not guesswork.', i: 'M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V14M12 18h.01' },
  { t: 'Phone or laptop', d: 'Practise in the browser on any device. Nothing to install.', i: 'M5 4h14v12H5zM2 20h20M10 18h4' },
]

const RESULT = [
  { t: 'Your score', d: 'Marks out of the total, with correct, wrong and skipped counts.' },
  { t: 'Time taken', d: 'How long you took, so you can see if you are fast enough.' },
  { t: 'Answers at a glance', d: 'A grid of every question: green correct, red wrong, grey not answered.' },
  { t: 'Question-by-question review', d: 'Your answer next to the correct answer, for every question.' },
  { t: 'Why it is correct', d: 'A short explanation that points to the line in the passage.' },
  { t: 'Tips for next time', d: 'Advice based on how you did, such as watching for option traps.' },
  { t: 'Every attempt saved', d: 'Come back to any past attempt and its review.' },
  { t: 'Progress over time', d: 'Track your comprehension scores across attempts.' },
]

const DOS = [
  { t: 'Skim the questions first', d: 'You will know what to look for when you read the passage.' },
  { t: 'Find the line before you answer', d: 'Every correct answer is backed by a line in the passage.' },
  { t: 'Watch words like always, only, never', d: 'Extreme words often make an option wrong.' },
  { t: 'Rule out options one by one', d: 'Cross off what the passage does not say, then choose.' },
  { t: 'Keep an eye on the clock', d: 'Move on from a hard question and come back from the palette.' },
]

const DONTS = [
  { t: 'Answer from general knowledge', d: 'Only what the passage says counts, even if you know more.' },
  { t: 'Pick an option for its familiar words', d: 'Options often copy passage words but change the meaning.' },
  { t: 'Read every word twice', d: 'Read once with care, then go back only for the line you need.' },
  { t: 'Get stuck on one question', d: 'One hard question can cost you three easy ones.' },
  { t: 'Assume the longest option is right', d: 'Length is not a clue. Check it against the passage.' },
]

const FAQS: [string, string][] = [
  ['What is comprehension practice on Examstone?', 'You read an English passage, legal or general, and answer objective questions about it against a timer. You get your score straight away, with an explanation for every question that shows where the answer is in the passage.'],
  ['What kind of passages are there?', 'Legal passages on law, courts and justice, and general passages on other topics, written in the style of court and government exam papers.'],
  ['How many questions are there per passage?', 'The number of questions and marks follows the exam pattern you choose. The marks per question are shown at the top of the test.'],
  ['Is there a time limit?', 'Yes. Each passage is timed, and your answers are submitted automatically when time runs out.'],
  ['Do I see the correct answers?', 'Yes. After you submit, you see your answer, the correct answer and a short explanation for every question.'],
  ['Can I practise on my phone?', 'Yes. Comprehension practice works in the browser on phones, tablets and laptops.'],
  ['How much does comprehension practice cost?', `Comprehension is available on its own for ₹${PRICE} a month. It is also included in the exam passes that have a comprehension paper. Registration is free.`],
  ['Are these the real exam passages?', 'No. They are practice passages written in the exam style, to build the reading habits the exam rewards.'],
]

export default function ComprehensionPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/` },
          { '@type': 'ListItem', position: 3, name: 'Comprehension', item: URL },
        ],
      },
      { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Reading comprehension practice', dateModified: UPDATED[PATH], inLanguage: 'en-IN', isPartOf: { '@id': `${SITE.url}/#website` }, publisher: { '@id': `${SITE.url}/#org` }, about: EXAMS_ABOUT },
      { '@type': 'HowTo', name: 'How comprehension practice works on Examstone', step: STEPS.map(([n, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: d })) },
      {
        '@type': 'Product',
        name: 'Examstone comprehension practice',
        description: 'Timed English comprehension practice on legal and general passages, with explanations.',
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/practice/">Practice</Link><span aria-hidden="true">/</span><span>Comprehension</span>
              </nav>
              <h1>Comprehension practice that shows where every answer is</h1>
              <p className="xp-lede">Read a legal or general passage, answer timed objective questions, and see your score at once. Every question comes with the correct answer and the line in the passage that proves it.</p>
              <div className="xp-status">
                <span className="st done">Legal and general passages</span>
                <span className="st next">₹{PRICE} a month</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#review">See the answer review</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Passage types</dt><dd>2</dd></div>
                <div><dt>Questions explained</dt><dd>All</dd></div>
                <div><dt>Result</dt><dd>Instant</dd></div>
                <div><dt>Per month</dt><dd>₹{PRICE}</dd></div>
              </dl>
            </div>

            <aside className="cp-card" aria-label="Example comprehension question with its explanation">
              <div className="cp-top"><span className="cp-cat">Legal</span><span className="cp-time">07:42</span></div>
              <p className="cp-pass">
                Lok Adalats settle disputes by mutual agreement between the parties. <mark>An award of a Lok Adalat is final, and no appeal lies against it.</mark> Their aim is quick and inexpensive justice.
              </p>
              <p className="cp-q"><b>Q4.</b> According to the passage, a Lok Adalat award:</p>
              <ul className="cp-opts">
                <li className="bad"><i>A</i>can always be appealed in a higher court</li>
                <li className="ok"><i>B</i>is final, with no appeal</li>
                <li><i>C</i>needs approval from a judge</li>
              </ul>
              <span className="cp-note">Found in line 2!</span>
                            <div className="cp-pal" aria-hidden="true">
                {['g', 'g', 'r', 'g', 'g', 'n', 'g', 'r', 'g', 'g'].map((c, i) => <span key={i} className={c}>{i + 1}</span>)}
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is Examstone comprehension practice?</h2>
              <p className="xp-answer">
                Examstone comprehension practice gives you <strong>legal and general English passages</strong> with <strong>timed objective questions</strong>. You get your <strong>score instantly</strong>, and every question is explained with the <strong>line in the passage</strong> that holds the answer.
              </p>
              <p className="xp-p">Comprehension marks are lost to option traps and to the clock, not to hard English. Seeing exactly where each answer sits in the passage trains you to find it faster next time.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Comprehension practice at a glance</caption>
                <tbody>
                  <tr><th scope="row">Passages</th><td>Legal and general</td></tr>
                  <tr><th scope="row">Questions</th><td>Objective, exam style</td></tr>
                  <tr><th scope="row">Timer</th><td>Yes, with auto-submit</td></tr>
                  <tr><th scope="row">Result</th><td>Instant score and answer grid</td></tr>
                  <tr><th scope="row">Review</th><td>Correct answer and explanation for every question</td></tr>
                  <tr><th scope="row">Progress</th><td>Every attempt saved</td></tr>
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
                <span className="ep-tag">Comprehension pass</span>
                <h2>Read faster and dodge option traps for ₹{PRICE} a month.</h2>
                <p>Buy comprehension on its own if reading is the part you want to fix. It is also included in the exam passes that have a comprehension paper.</p>
                <ul className="ep-inc">
                  <li>All legal and general passages</li>
                  <li>Timed, exam-style questions</li>
                  <li>Explanation for every answer</li>
                  <li>Every attempt saved</li>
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

        {/* 4. How it works */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">How it works</h2>
            <p className="sec-sub">One passage takes a few minutes, from reading to review.</p>
            <ol className="lw-blocks pw-how">
              {STEPS.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 5. In the test */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">In the test</h2>
            <p className="sec-sub">Built like the exam screen, so the real paper feels familiar.</p>
            <ul className="mt-feats es-feats lw-feats">
              {TEST.map((f) => (
                <li key={f.t}>
                  <span className="mt-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={f.i} /></svg></span>
                  <b>{f.t}</b><span>{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Result */}
        <section className="xp-sec" id="review">
          <div className="wrap">
            <h2 className="sec-h">What you get after you submit</h2>
            <p className="sec-sub">Not just a score: the reason behind every right and wrong answer.</p>
            <ol className="mt-after">
              {RESULT.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 7. Do / don't */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Comprehension dos and don’ts</h2>
            <p className="sec-sub">The reading habits that turn guesses into marks.</p>
            <DoDont
              dos={DOS}
              donts={DONTS}
              swap={{
                label: 'Spotting an option trap',
                bad: 'Lok Adalats settle all disputes in India. (The passage never says “all”.)',
                good: 'Lok Adalats settle disputes by mutual agreement. (Line 1 says exactly this.)',
              }}
            />
          </div>
        </section>

        <ExamsCovered practice="Comprehension practice" />

        <Reviews focus="Comprehension" title="What students say about comprehension practice" />

        {/* 8. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Comprehension practice: questions answered</h2>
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
              <h2>Read your first passage today. See where every answer hides.</h2>
              <p>Registration is free. Comprehension for ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
