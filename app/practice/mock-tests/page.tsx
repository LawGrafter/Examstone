import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import ExamsCovered, { EXAMS_ABOUT } from '@/components/ExamsCovered'
import { withSocial } from '@/lib/social'
import { SITE, appLink, whatsappLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate } from '@/lib/updated'

/*
 * Practice page: mock tests. Every feature listed here exists in the Examstone app
 * (test screen, results, revision, wrong answers, leaderboard, saved and paused tests,
 * revision notes). Check the app before adding a feature to this page.
 */

const PATH = '/practice/mock-tests/'
const URL = `${SITE.url}${PATH}`

export const metadata: Metadata = withSocial({
  title: 'Online Mock Test for Court Exams (TCS iON)',
  description:
    'Online mock tests for High Court and government exams in the real TCS iON interface, in English and Hindi, with section-wise analysis and explanations.',
  alternates: { canonical: PATH },
}, PATH)

const IN_TEST = [
  { t: 'The real TCS iON screen', d: 'Question panel, palette and section tabs laid out the way the exam centre shows them.', i: 'M3 4h18v12H3zM8 20h8M12 16v4' },
  { t: 'All five answer statuses', d: 'Answered, Not answered, Marked for review, Marked and answered, and Not visited, in their exam colours.', i: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { t: 'Save & Next, Mark for review', d: 'The same buttons and flow as the real test, so your hands know the drill on exam day.', i: 'M5 12h14M13 6l6 6-6 6' },
  { t: 'Hindi and English', d: 'Switch the question language at any time during the test.', i: 'M4 5h8M8 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M13 21l4-10 4 10M14.5 17h5' },
  { t: 'Timer with auto-submit', d: 'A live countdown, and the test submits itself when time runs out, just like the real one.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { t: 'Jump to any question', d: 'Move around the paper from the palette and come back to marked questions before you submit.', i: 'M4 6h16M4 12h10M4 18h7' },
  { t: 'Pause and continue later', d: 'Pause a test and pick it up from Paused tests. Your answers stay saved and the clock stops.', i: 'M9 5v14M15 5v14' },
  { t: 'Negative marking as per exam', d: 'Marks are cut for wrong answers only where your exam does it, so your score matches the real scheme.', i: 'M5 12h14' },
]

const AFTER = [
  { t: 'Score, accuracy and time', d: 'Your marks, accuracy and time taken the moment you submit.' },
  { t: 'Section-wise breakdown', d: 'How you did in each section. Tap a subject to review just its questions.' },
  { t: 'Answer map', d: 'Every question at a glance: correct, incorrect or left unanswered.' },
  { t: 'Full revision', d: 'Go through each question with your answer and the correct one side by side.' },
  { t: 'Your mistakes, in one place', d: 'Wrong answers from all your tests collect in one list, filtered by exam, topic or test.' },
  { t: 'AI explanations', d: 'Ask for an explanation of any question you got wrong, in plain words.' },
  { t: 'Leaderboard', d: 'See your rank and average score against other aspirants for your exam, over 7 or 30 days.' },
  { t: 'Retake and save', d: 'Retake a test to check you fixed the gaps, and save tests to attempt later.' },
]

const NOTES = [
  ['Static GK', ['National parks', 'Tiger reserves', 'Elephant reserves', 'Bird sanctuaries', 'Ramsar sites']],
  ['English', ['Tenses', 'Subject–verb agreement', 'Noun and pronoun rules', 'Idioms and phrases', 'Synonyms', 'One-word substitution']],
] as const

const STEPS = [
  ['Start with topics', 'Pick a topic such as History or Computer Awareness and take its short timed tests to find your weak areas.'],
  ['Fix the mistakes', 'Open Your mistakes after every test. Read the explanation and the revision notes for anything you got wrong.'],
  ['Move to full-length tests', 'Sit full mocks in one go, with the timer, exactly as you would in the exam hall.'],
  ['Track and repeat', 'Watch your section scores and rank. Retake tests until the weak sections stop being weak.'],
]

/** Mock test categories in the app, sold one by one. */
const CATEGORY_PRICE = 149
const CATEGORIES: { name: string; desc: string; tone: string }[] = [
  { name: 'Allahabad High Court PS', desc: 'Timed tests on the Allahabad High Court Personal Secretary pattern.', tone: 'green' },
  { name: 'Patna High Court Stenographer', desc: 'Objective paper practice for the Patna High Court Stenographer exam.', tone: 'blue' },
  { name: 'SSC & Other Exams', desc: 'Practice for SSC and other government exams with an objective paper.', tone: 'violet' },
  { name: 'Delhi High Court JJA', desc: 'Timed tests for the Delhi High Court Junior Judicial Assistant exam.', tone: 'amber' },
  { name: 'Allahabad High Court RO/ARO', desc: 'Stage 1 practice for Review Officer and Assistant Review Officer.', tone: 'red' },
  { name: 'Supreme Court Personal Assistant', desc: 'Objective test practice for the Supreme Court Personal Assistant exam.', tone: 'teal' },
  { name: 'Supreme Court JCA', desc: 'Timed tests for the Supreme Court Junior Court Assistant exam.', tone: 'navy' },
]

const FAQS: [string, string][] = [
  ['Are Examstone mock tests in the TCS iON interface?', 'Yes. The test screen follows the TCS iON layout used in court recruitment exams: the question panel, the numbered palette with five answer statuses, section tabs, Save & Next and Mark for review.'],
  ['Can I take mock tests in Hindi?', 'Yes. You can switch the question language between English and Hindi at any time during the test.'],
  ['Which exams have mock tests on Examstone?', `Mock tests are available for ${CATEGORIES.map((c) => c.name).join(', ')}. Each has full-length and topic-wise timed tests.`],
  ['Is there negative marking in the mock tests?', 'Only where your exam has it. Each test follows its exam’s marking scheme, and your result shows any marks cut for wrong answers.'],
  ['Can I pause a mock test?', 'Yes. Paused tests keep your answers and stop the clock, and you can continue them later from the Paused tests list.'],
  ['What do I get after submitting a test?', 'Your score, accuracy and time, a section-wise breakdown, an answer map, a full revision of every question with the correct answer, and your rank on the leaderboard.'],
  ['How do the AI explanations work?', 'Any question you got wrong is saved in Your mistakes. From there you can ask for an explanation of the question and its correct answer. Explanations use AI credits, and a credit is only used if the explanation is generated.'],
  ['How much do the mock tests cost?', `Registration is free. Each mock test category costs ₹${CATEGORY_PRICE} a month, so you pay only for the exam you are preparing for. One payment, no auto-renewal.`],
]

const PAL: [number, string][] = [
  [1, 'a'], [2, 'a'], [3, 'n'], [4, 'a'], [5, 'm'], [6, 'a'], [7, ''], [8, 'a'], [9, 'n'], [10, 'a c'],
  [11, 'ma'], [12, 'm'], [13, ''], [14, ''], [15, ''], [16, ''], [17, ''], [18, ''], [19, ''], [20, ''],
]

export default function MockTestsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/` },
          { '@type': 'ListItem', position: 3, name: 'Mock tests', item: URL },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: 'Court exam mock tests in the TCS iON interface',
        dateModified: UPDATED[PATH],
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE.url}/#website` },
        publisher: { '@id': `${SITE.url}/#org` },
        about: EXAMS_ABOUT,
      },
      {
        '@type': 'Product',
        name: 'Examstone mock test category',
        description: 'Full-length and topic-wise mock tests for one exam category in the TCS iON interface, in English and Hindi, with analysis and AI explanations.',
        brand: { '@type': 'Brand', name: SITE.name },
        image: `${SITE.url}/og.png`,
        offers: { '@type': 'Offer', price: CATEGORY_PRICE, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: URL, seller: { '@id': `${SITE.url}/#org` } },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/practice/">Practice</Link><span aria-hidden="true">/</span><span>Mock tests</span>
              </nav>
              <h1>Court exam mock tests that feel like exam day</h1>
              <p className="xp-lede">Full-length and topic-wise tests in the real TCS iON interface, in English and हिन्दी. Section-wise analysis, a full revision and AI explanations after every attempt.</p>
              <div className="xp-status">
                <span className="st done">Real TCS iON layout</span>
                <span className="st next">₹{CATEGORY_PRICE} a month per category</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href={appLink('/login')}>Log in to practise</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Answer statuses</dt><dd>5</dd></div>
                <div><dt>Languages</dt><dd>2</dd></div>
                <div><dt>Interface</dt><dd>TCS iON</dd></div>
                <div><dt>Per category</dt><dd>₹{CATEGORY_PRICE}</dd></div>
              </dl>
            </div>

            <aside className="mt-screen" aria-label="Example of the mock test screen">
              <div className="mt-bar"><span>Section A · General Studies</span><b>01:42:18</b></div>
              <div className="mt-body">
                <div className="mt-q">
                  <p className="mt-qn">Question 10</p>
                  <p className="mt-qt">Which Article of the Constitution deals with the original jurisdiction of the Supreme Court?</p>
                  <ul className="mt-opts">
                    <li>Article 32</li>
                    <li className="on">Article 131</li>
                    <li>Article 226</li>
                    <li>Article 143</li>
                  </ul>
                  <div className="mt-btns"><span className="b1">Mark for review</span><span className="b2">Save &amp; Next</span></div>
                </div>
                <div className="mt-pal">
                  <p>Question palette</p>
                  <div className="mt-grid">{PAL.map(([n, c]) => <span key={n} className={c}>{n}</span>)}</div>
                  <ul className="mt-leg">
                    <li><i className="a" />Answered</li><li><i className="n" />Not answered</li>
                    <li><i className="m" />Marked</li><li><i />Not visited</li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is an Examstone mock test?</h2>
              <p className="xp-answer">
                An Examstone mock test is a <strong>timed online practice test</strong> for Indian court recruitment exams, set on the latest exam pattern and shown in the <strong>TCS iON interface</strong> used in the real exam. You can take it in English or Hindi, and you get a <strong>full analysis</strong> as soon as you submit.
              </p>
              <p className="xp-p">Most court exams start with an objective paper that decides who reaches the written stage. Practising on the same screen removes the surprise on exam day, so all your attention goes to the questions.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Examstone mock tests at a glance</caption>
                <tbody>
                  <tr><th scope="row">Interface</th><td>TCS iON layout with question palette</td></tr>
                  <tr><th scope="row">Test types</th><td>Full-length tests and topic-wise tests</td></tr>
                  <tr><th scope="row">Languages</th><td>English and Hindi, switch any time</td></tr>
                  <tr><th scope="row">Marking</th><td>As per each exam, including negative marking</td></tr>
                  <tr><th scope="row">Results</th><td>Score, accuracy, time and section-wise analysis</td></tr>
                  <tr><th scope="row">After the test</th><td>Revision, mistakes list, AI explanations, leaderboard</td></tr>
                  <tr><th scope="row">Devices</th><td>Phone, tablet or computer, in the browser</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. During the test */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">Inside the test: exactly like the exam hall</h2>
            <p className="sec-sub">Everything on the screen works the way the real computer-based test does.</p>
            <ul className="mt-feats">
              {IN_TEST.map((f) => (
                <li key={f.t}>
                  <span className="mt-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={f.i} /></svg></span>
                  <b>{f.t}</b><span>{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. After the test */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">After you submit: know exactly what to fix</h2>
            <p className="sec-sub">A mock test is only useful if you learn from it. Every attempt ends with a full report.</p>
            <ol className="mt-after">
              {AFTER.map((a) => <li key={a.t}><b>{a.t}</b><span>{a.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 5. Categories */}
        <section className="xp-sec xp-mist" id="categories">
          <div className="wrap">
            <h2 className="sec-h">Exam categories available</h2>
            <p className="sec-sub">Full-length and topic-wise timed tests for each exam. Unlock only the category you need, at ₹{CATEGORY_PRICE} a month.</p>
            <ul className="mc-grid">
              {CATEGORIES.map((c) => (
                <li key={c.name} className={`mc mc-${c.tone}`}>
                  <a href={appLink('/signup')}>
                    <span className="mc-top">
                      <span className="mc-ic" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={c.name.startsWith('SSC') ? 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5' : 'M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z'} /></svg>
                      </span>
                      <span className="mc-price"><b>₹{CATEGORY_PRICE}</b>/month</span>
                    </span>
                    <b className="mc-name">{c.name}</b>
                    <span className="mc-meta"><i>{c.desc}</i></span>
                    <span className="mc-go">Register to unlock</span>
                  </a>
                </li>
              ))}
              <li className="mc mc-soon">
                <a href={whatsappLink('Hi, which mock test categories are coming next on Examstone?')}>
                  <span className="mc-top"><span className="mc-ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></span>
                  <b className="mc-name">More categories coming</b>
                  <span className="mc-meta"><i>Tell us your exam and we will prioritise it</i></span>
                  <span className="mc-go">Suggest an exam</span>
                </a>
              </li>
            </ul>
            <p className="xp-small">Exam passes that include an objective paper already include the mock tests for that exam.</p>
          </div>
        </section>

        {/* 6. Revision notes + how to use */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Revision notes built in</h2>
              <p className="xp-p">Short notes for the topics that come up again and again, so you can revise right after a test.</p>
              {NOTES.map(([h, items]) => (
                <div key={h} className="mt-notes">
                  <b>{h}</b>
                  <ul className="syl">{items.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
            <div>
              <h2 className="sec-h">How to use mock tests well</h2>
              <ol className="steps mt-steps">
                {STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
              </ol>
            </div>
          </div>
        </section>

        <ExamsCovered practice="Mock test practice" />

        <Reviews focus="Mock tests" title="What students say about the mock tests" />

        {/* 7. FAQ */}
        <section className="xp-sec xp-mist">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Mock tests: questions answered</h2>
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
              <h2>Sit your first mock test today.</h2>
              <p>Registration is free. Mock test categories from ₹{CATEGORY_PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
