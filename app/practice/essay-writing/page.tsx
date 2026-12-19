import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import { withSocial } from '@/lib/social'
import { SITE, appLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate } from '@/lib/updated'

/*
 * Practice page: essay writing. Every feature here exists in the Examstone app
 * (essay-writing topics, writing screen, AI evaluation, result page). The marking split
 * matches the app's practice rubric (lib/exam-marking-schemes.ts). Check the app before
 * adding a feature to this page.
 */

const PATH = '/practice/essay-writing/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Essay Writing Practice with AI Marking for Court Exams',
  description:
    'Write exam-style essays and get them marked by AI on the RO/ARO or PA/SPA scheme in about a minute, with feedback, spelling checks and a model essay. ₹149 a month.',
  alternates: { canonical: PATH },
}, PATH)

/** Practice rubric: four criteria, scaled to each exam's essay marks. */
const CRITERIA = [
  { key: 'Ideas & facts', full: 'Constitutional accuracy and conceptual clarity', wants: 'Correct facts and clear, sensible ideas about the topic.', ro: 10, dhc: 13, cls: 'a' },
  { key: 'Staying on topic', full: 'Relevance to topic and coherence', wants: 'Every paragraph answers the topic asked, with no padding or repetition.', ro: 8, dhc: 11, cls: 'b' },
  { key: 'Structure', full: 'Logical structure and flow', wants: 'A clear introduction, body and conclusion, with smooth links between paragraphs.', ro: 7, dhc: 9, cls: 'c' },
  { key: 'Language', full: 'Language proficiency and expression', wants: 'Formal, simple English with correct spelling and grammar.', ro: 5, dhc: 7, cls: 'd' },
]

const WRITING = [
  { t: 'Exam-style topics', d: 'Topics in the themes court exams set, with a search box to find any subject fast.', i: 'M4 6h16M4 12h16M4 18h10' },
  { t: 'Choose your exam’s scheme', d: 'Mark each attempt on the RO/ARO scheme (30 marks) or the PA/SPA scheme (40 marks).', i: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
  { t: 'Exam timer', d: 'A countdown based on your exam’s time for the essay, and it submits itself when time ends.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
  { t: 'Word counter and guide', d: 'A live word count with the target length for your exam. Hide it if you want to practise without it.', i: 'M5 6h14M5 10h14M5 14h8M5 18h5' },
  { t: 'Draft saved as you type', d: 'Your writing is kept on your device, so a dropped connection does not lose your essay.', i: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8' },
  { t: 'Phone or laptop', d: 'Write in the browser on any device. Nothing to install.', i: 'M5 4h14v12H5zM2 20h20M10 18h4' },
]

const RESULT = [
  { t: 'Your score, part by part', d: 'Marks for each of the four criteria, and how they add up to your total.' },
  { t: 'Examiner’s feedback', d: 'For every criterion, a plain note on why you got those marks and what you missed.' },
  { t: 'What worked, what to fix', d: 'Your strengths and the one or two changes that will lift your next essay most.' },
  { t: 'Spelling mistakes in red', d: 'Every misspelt word is highlighted in your essay. Tap it to see the correct spelling.' },
  { t: 'Length check', d: 'See if your essay was too short, a bit short or a good length for your exam.' },
  { t: 'Model essay', d: 'A full-marks answer, part by part, showing what each paragraph does and which marks it earns.' },
  { t: 'Download as PDF', d: 'Save your essay, marks and feedback as a PDF to revise from later.' },
  { t: 'Progress over time', d: 'Your essay scores across attempts, so you can see the improvement.' },
]

const THEMES = ['Legal and governance', 'Society', 'Environment', 'Economy and education', 'Science and technology']

const STEPS = [
  ['Read one model essay first', 'Pick a topic and study the model essay’s structure before writing your own.'],
  ['Write in exam time', 'Use the timer. An essay written without time pressure does not prepare you for the exam hall.'],
  ['Fix one thing at a time', 'Read the feedback and choose the weakest criterion. Work only on that in the next essay.'],
  ['Write three a week', 'Regular practice beats one long session. Watch your scores climb on the progress chart.'],
]

const FAQS: [string, string][] = [
  ['How is my essay marked on Examstone?', 'AI marks your essay on four criteria: ideas and facts, staying on topic, structure, and language. The marks are scaled to your exam: out of 30 for Allahabad High Court RO/ARO and out of 40 for Delhi High Court PA/SPA.'],
  ['How long does it take to get my marks?', 'Usually about a minute after you submit.'],
  ['Which exams is the essay practice for?', 'The essay marking follows the schemes of the Allahabad High Court RO/ARO Mains (30 marks) and the Delhi High Court PA/SPA descriptive paper (40 marks). You choose the scheme each time you start an essay. The practice also suits other court and government exams with an English essay.'],
  ['What feedback do I get?', 'Your marks for each criterion with a note on why, your strengths and what to fix, spelling mistakes highlighted in your essay, a length check and a model essay explained part by part. You can download it all as a PDF.'],
  ['Can I write the essay in Hindi?', 'Essay practice is in English, as the essay papers of these exams are set in English.'],
  ['Is there a timer?', 'Yes. The timer follows your exam’s time for the essay and submits your essay automatically when it runs out.'],
  ['How much does essay practice cost?', `Essay writing is available on its own for ₹${PRICE} a month. It is also included in the Allahabad High Court RO/ARO and Delhi High Court PA/SPA exam passes. Registration is free.`],
  ['Is the AI marking the same as the real exam?', 'No. It is a practice guide built on the exam’s marking pattern, to show you what to improve. It is not an official result and cannot predict your actual marks.'],
]

export default function EssayWritingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/mock-tests/` },
          { '@type': 'ListItem', position: 3, name: 'Essay writing', item: URL },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: 'Essay writing practice with AI marking for court exams',
        dateModified: UPDATED[PATH],
        publisher: { '@id': `${SITE.url}/#org` },
      },
      {
        '@type': 'Product',
        name: 'Examstone essay writing practice',
        description: 'AI-marked essay writing practice for court exams on the RO/ARO and PA/SPA schemes.',
        brand: { '@type': 'Brand', name: SITE.name },
        image: `${SITE.url}/og.png`,
        offers: { '@type': 'Offer', price: PRICE, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: URL },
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Practice</span><span aria-hidden="true">/</span><span>Essay writing</span>
              </nav>
              <h1>Essay writing practice, marked like the exam</h1>
              <p className="xp-lede">Write an exam-style essay on the clock and get it marked by AI on your exam’s scheme in about a minute. Feedback on every criterion, spelling checks and a model essay to learn from.</p>
              <div className="xp-status">
                <span className="st done">RO/ARO and PA/SPA schemes</span>
                <span className="st next">₹{PRICE} a month</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#pricing">See the ₹{PRICE} plan</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Criteria marked</dt><dd>4</dd></div>
                <div><dt>Marked in</dt><dd>~1 min</dd></div>
                <div><dt>Exam schemes</dt><dd>2</dd></div>
                <div><dt>Per month</dt><dd>₹{PRICE}</dd></div>
              </dl>
            </div>

            <aside className="es-sheet" aria-label="Example of a marked essay">
              <span className="es-score">24/30</span>
              <p className="es-q">Essay: The role of technology in delivering speedy justice</p>
              <p className="es-p">Courts in India carry a backlog of over four crore cases. <u>e-filing and virtual hearings have cut adjournments</u> for litigants in distant districts.</p>
              <span className="es-note n1">Good example, +2</span>
              <p className="es-p">Technology alone cannot solve the problem. <mark>Many courts still lacks</mark> reliable internet and trained staff.</p>
              <span className="es-note n2">“lack”, check grammar</span>
              <ul className="es-crit">
                <li><span>Ideas &amp; facts</span><b>8/10</b></li>
                <li><span>Staying on topic</span><b>7/8</b></li>
                <li><span>Structure</span><b>5/7</b></li>
                <li><span>Language</span><b>4/5</b></li>
              </ul>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is Examstone essay practice?</h2>
              <p className="xp-answer">
                Examstone essay practice lets you <strong>write a timed essay online</strong> on an exam-style topic and get it <strong>marked by AI on four criteria</strong>, using the marks of your exam’s essay. You get your score, feedback on each criterion and a <strong>model essay</strong> in about a minute.
              </p>
              <p className="xp-p">In court exams like the Allahabad High Court RO/ARO Mains and the Delhi High Court PA/SPA paper, the essay alone carries 30 to 40 marks. It is also the part most aspirants practise least, because nobody is there to check it.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Essay practice at a glance</caption>
                <tbody>
                  <tr><th scope="row">Topics</th><td>Exam-style topics by theme, with search</td></tr>
                  <tr><th scope="row">Marking</th><td>RO/ARO scheme (30) or PA/SPA scheme (40)</td></tr>
                  <tr><th scope="row">Criteria</th><td>Ideas and facts, staying on topic, structure, language</td></tr>
                  <tr><th scope="row">Time to result</th><td>About a minute</td></tr>
                  <tr><th scope="row">You get</th><td>Feedback, spelling check, model essay, PDF</td></tr>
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
                <span className="ep-tag">Essay writing pass</span>
                <h2>Master the essay paper for ₹{PRICE} a month.</h2>
                <p>Buy essay writing on its own if that is the paper you want to master. It is also included in the RO/ARO and PA/SPA exam passes.</p>
                <ul className="ep-inc">
                  <li>All exam-style essay topics</li>
                  <li>AI marking on the RO/ARO or PA/SPA scheme</li>
                  <li>Feedback, spelling check and model essay</li>
                  <li>PDF download and progress tracking</li>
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

        {/* 4. How it is marked */}
        <section className="xp-sec" id="marking">
          <div className="wrap">
            <h2 className="sec-h">How your essay is marked</h2>
            <p className="sec-sub">Four criteria, the ones examiners look for, scaled to the essay marks of your exam.</p>
            <div className="marks-bar" role="img" aria-label="Essay marks on the RO/ARO scheme: ideas and facts 10, staying on topic 8, structure 7, language 5">
              {CRITERIA.map((c) => (
                <span key={c.key} style={{ flexGrow: c.ro }} className={`mb-${c.cls}`}><b>{c.ro}</b><i>{c.key}</i></span>
              ))}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Criterion</th><th scope="col">What the examiner wants</th><th scope="col">RO/ARO</th><th scope="col">PA/SPA</th></tr></thead>
                <tbody>
                  {CRITERIA.map((c) => (
                    <tr key={c.key}><td><b>{c.key}</b><br /><small className="es-full">{c.full}</small></td><td>{c.wants}</td><td className="num">{c.ro}</td><td className="num">{c.dhc}</td></tr>
                  ))}
                  <tr className="tot"><td colSpan={2}>Total</td><td className="num">30</td><td className="num">40</td></tr>
                </tbody>
              </table>
            </div>
            <p className="xp-small">A short essay can also lose marks in a separate length check. This is a practice rubric based on the exam pattern, not the official answer key.</p>
          </div>
        </section>

        {/* 5. While you write */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">While you write</h2>
            <p className="sec-sub">A writing screen built for exam practice, not for a blank document.</p>
            <ul className="mt-feats es-feats">
              {WRITING.map((f) => (
                <li key={f.t}>
                  <span className="mt-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={f.i} /></svg></span>
                  <b>{f.t}</b><span>{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Result */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">What you get after you submit</h2>
            <p className="sec-sub">Not just a number. A full report that tells you exactly how to write the next essay better.</p>
            <ol className="mt-after">
              {RESULT.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 7. Themes + steps */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Topics that court exams set</h2>
              <p className="xp-p">Practise across the themes that keep appearing in court and government essay papers.</p>
              <div className="mt-notes"><b>Essay themes</b><ul className="syl">{THEMES.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
            <div>
              <h2 className="sec-h">How to improve fast</h2>
              <ol className="steps mt-steps">
                {STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
              </ol>
            </div>
          </div>
        </section>

        <Reviews focus="Essay" title="What students say about their essay scores" />

        {/* 8. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Essay practice: questions answered</h2>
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
              <h2>Write your first essay today. See your marks in a minute.</h2>
              <p>Registration is free. Essay writing for ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
