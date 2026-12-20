import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PlanPicker from '@/components/PlanPicker'
import { SITE, appLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate, examWebPageLd } from '@/lib/updated'
import { GATEWAY_FEE_PERCENT, MRP, COUPON_OFF } from '@/lib/exams'
import ExamGuides from '@/components/ExamGuides'

/*
 * Allahabad High Court RO/ARO 2026 exam page.
 * Official source: abridged advertisement No. 02/RO/ARO/CA/2026 dated 01.06.2026
 * (allahabadhighcourt.in/event/event_25859_01-06-2026.pdf) for posts, pay, age, eligibility,
 * dates and fees. Exam scheme from the detailed advertisement, matching the app's
 * lib/exam-config-2026.ts. Re-check when the Stage I result and Mains dates are announced.
 */

const SLUG = 'allahabad-high-court-ro-aro'
const URL = `${SITE.url}/exams/${SLUG}/`
/** Recruitment cycle shown on the page. Change with the next notification. */
const YEAR = 2026
const LAST_CHECKED = '19 December 2026'
const OFFICIAL_AD = 'https://www.allahabadhighcourt.in/event/event_25859_01-06-2026.pdf'

const PLANS = [
  { months: 1, price: 299, mrp: MRP[0], credits: 150 },
  { months: 2, price: 499, mrp: MRP[1], credits: 300, couponOff: COUPON_OFF[2] },
  { months: 3, price: 699, mrp: MRP[2], credits: 450, couponOff: COUPON_OFF[3] },
]

const INCLUDED = [
  ['Stage I mock tests', '200-question tests on the latest pattern, in Hindi and English'],
  ['Essay writing', 'Exam topics, marked out of 30 with line-by-line feedback'],
  ['Précis writing', 'Exam-length passages, checked for length, meaning and copying'],
  ['Translation', 'English to Hindi and Hindi to English legal passages'],
  ['Comprehension', '40-mark passages with a 15-minute timer'],
] as const

const VACANCIES = [
  { post: 'Review Officer', short: 'RO', count: 138, pay: 'Level 8', range: '₹47,600 to ₹1,51,100' },
  { post: 'Assistant Review Officer', short: 'ARO', count: 380, pay: 'Level 7', range: '₹44,900 to ₹1,42,400' },
  { post: 'Computer Assistant', short: 'CA', count: 25, pay: 'Level 4', range: '₹25,500 to ₹81,100' },
]

const STAGES = [
  {
    n: 'Stage 1',
    name: 'Preliminary examination',
    type: 'Objective, computer based',
    facts: ['200 questions', '200 marks', '3 hours'],
    note: 'Screening test. Qualifying candidates are called for the Mains.',
    help: 'Full 200-question mocks in the TCS iON interface',
  },
  {
    n: 'Stage 2',
    name: 'Main examination',
    type: 'Descriptive, written in English and Hindi',
    facts: ['5 sections', '150 marks', '2 hours'],
    note: 'Counts towards the final merit list.',
    help: 'Every section practised with AI marking',
  },
  {
    n: 'Stage 3',
    name: 'Computer knowledge test',
    type: 'Typing test on computer',
    facts: ['About 500 words', '50 marks', '20 minutes'],
    note: 'Minimum 25 marks out of 50 to qualify. Counts towards the final merit list.',
    help: '',
  },
]

const MAINS = [
  { sec: 'A', name: 'Essay writing', lang: 'English', marks: 30, extra: 'About 200 words' },
  { sec: 'B', name: 'Précis writing', lang: 'English', marks: 30, extra: '' },
  { sec: 'C (i)', name: 'Translation, English to Hindi', lang: 'English and Hindi', marks: 25, extra: '' },
  { sec: 'C (ii)', name: 'Translation, Hindi to English', lang: 'Hindi and English', marks: 25, extra: '' },
  { sec: 'D', name: 'Comprehension', lang: 'English', marks: 40, extra: '' },
]

const SYLLABUS = [
  'General science', 'History of India', 'Indian national movement', 'Indian and world geography',
  'Indian polity', 'Indian economy', 'Current affairs', 'General knowledge of Uttar Pradesh',
  'General Hindi', 'General English', 'Reasoning', 'Elementary computer knowledge',
]

const PLAN_STEPS = [
  ['Learn the format', 'Read one model answer for each Mains section and note the word limits and marks.'],
  ['Write daily, in exam time', 'One essay or précis a day, plus one translation passage in each direction.'],
  ['Read the feedback', 'Fix the one thing each evaluation flags before writing the next answer.'],
  ['Sit full papers', 'In the last two weeks, write the whole 150-mark paper in 2 hours, twice a week.'],
]

const FAQS: [string, string][] = [
  ['What is the Allahabad High Court RO/ARO exam?', 'It is the recruitment examination of the High Court of Judicature at Allahabad for Review Officer and Assistant Review Officer posts (and Computer Assistant). The 2026 cycle was notified on 1 June 2026 under Advertisement No. 02/2026 for 543 posts, and is conducted with the National Testing Agency.'],
  ['How many vacancies are there in Allahabad High Court RO/ARO 2026?', 'There are 543 posts: 138 Review Officer, 380 Assistant Review Officer and 25 Computer Assistant, as listed in the official advertisement. The numbers are the minimum direct-recruitment vacancies and can change.'],
  ['What is the exam pattern for Allahabad High Court RO/ARO 2026?', 'There are three stages. Stage I is an objective preliminary exam of 200 questions for 200 marks in 3 hours. Stage II is a descriptive Mains of 150 marks in 2 hours: essay 30, précis 30, English to Hindi translation 25, Hindi to English translation 25 and comprehension 40. Stage III is a 50-mark computer knowledge (typing) test of 20 minutes.'],
  ['How is the final merit list prepared?', 'The preliminary exam is a screening test. The final merit is prepared from the marks of the Mains (Stage II) and the computer knowledge test (Stage III), and candidates must also clear each stage that has qualifying marks.'],
  ['What is the salary of an Allahabad High Court Review Officer?', 'A Review Officer is in pay Level 8 (₹47,600 to ₹1,51,100) and an Assistant Review Officer in Level 7 (₹44,900 to ₹1,42,400), under the 7th Pay Commission, plus allowances.'],
  ['What is the age limit for Allahabad High Court RO/ARO 2026?', 'Candidates must be 21 to 35 years old on 1 July 2026, with relaxation for reserved categories as per the rules.'],
  ['How should I prepare for the RO/ARO Mains?', 'Write under exam conditions every day and get each answer checked. On Examstone you can write essays, précis, translations and comprehension answers and get them marked against the 150-mark scheme within about a minute, with notes on what to fix.'],
  ['Is Examstone connected to the Allahabad High Court?', 'No. Examstone is an independent practice platform run by Atvicon Technologies. Always confirm dates and rules on allahabadhighcourt.in.'],
]

export const metadata: Metadata = withSocial({
  title: 'Allahabad High Court RO ARO 2026 Exam Pattern',
  description:
    'Allahabad High Court RO/ARO 2026: 543 posts, 150-mark Mains pattern, syllabus, salary and eligibility. Practise mocks and get answers marked by AI.',
  alternates: { canonical: `/exams/${SLUG}/` },
}, '/exams/allahabad-high-court-ro-aro/', 'article')

export default function AhcRoAroPage() {
  const total = MAINS.reduce((a, m) => a + m.marks, 0)
  const maxVac = Math.max(...VACANCIES.map((v) => v.count))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      examWebPageLd(`/exams/${SLUG}/`, metadata.title as string, metadata.description as string, 'Allahabad High Court Review Officer and Assistant Review Officer recruitment examination'),
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Exams', item: `${SITE.url}/#exams` },
          { '@type': 'ListItem', position: 3, name: 'Allahabad High Court RO/ARO', item: URL },
        ],
      },
      {
        '@type': 'Product',
        name: 'Examstone Allahabad High Court RO/ARO pass',
        description: 'Mock tests and AI-marked Mains practice for the Allahabad High Court RO/ARO exam.',
        image: `${SITE.url}/og.png`,
        brand: { '@type': 'Brand', name: SITE.name },
        offers: PLANS.map((p) => ({ '@type': 'Offer', name: `${p.months} month pass`, price: p.price, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: URL })),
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
        {/* 1. Pricing first */}
        <section className="xp-hero">
          <div className="wrap xp-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#exams">Exams</Link><span aria-hidden="true">/</span><span>Allahabad High Court RO/ARO</span>
              </nav>
              <p className="xp-court">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z" /></svg>
                High Court of Judicature at Allahabad
              </p>
              <h1>Allahabad High Court RO/ARO {YEAR} preparation</h1>
              <p className="xp-lede">Mock tests for the preliminary exam and AI-marked practice for every section of the 150-mark Mains: essay, précis, translation and comprehension. Built on the 2026 exam pattern.</p>
              <div className="xp-status">
                <span className="st done">Updated for the {YEAR} notification</span>
                <span className="st next">Stage 1 mocks and Mains practice</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[`/exams/${SLUG}/`]}>{shortDate(UPDATED[`/exams/${SLUG}/`])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/plans')}>Get the RO/ARO pass</a>
                <a className="btn btn-line" href="#pattern">See the exam pattern</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Posts</dt><dd>543</dd></div>
                <div><dt>Mains marks</dt><dd>150</dd></div>
                <div><dt>Stages</dt><dd>3</dd></div>
                <div><dt>RO pay level</dt><dd>8</dd></div>
              </dl>
            </div>

            <aside className="xp-pass" aria-label="RO/ARO pass pricing">
              <header className="xp-pass-top"><span>Examstone pass</span><span>AHC-ROARO-26</span></header>
              <div className="xp-pass-body">
                <h2>RO/ARO complete pass</h2>
                <p className="xp-inc-l">Everything for Stage I and the Mains</p>
                <ul className="epass-tags xp-tags">
                  {INCLUDED.map(([t]) => (
                    <li key={t} className={t.startsWith('Stage I') ? 'tag-mock' : undefined}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="xp-pass-stub">
                <PlanPicker plans={PLANS} buyHref={appLink('/plans')} signupHref={appLink('/signup')} gatewayPercent={GATEWAY_FEE_PERCENT} />
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Overview: answer first, for search and AI summaries */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is the Allahabad High Court RO/ARO exam?</h2>
              <p className="xp-answer">
                The Allahabad High Court RO/ARO exam is the recruitment examination of the High Court of Judicature at Allahabad for <strong>Review Officer</strong> and <strong>Assistant Review Officer</strong> posts. The 2026 cycle, notified on 1 June 2026 under Advertisement No. 02/2026, has <strong>543 posts</strong> and three stages: an objective prelims, a 150-mark descriptive Mains and a computer knowledge test.
              </p>
              <p className="xp-p">The exam is conducted with the National Testing Agency. The prelims only screens candidates; the final merit list comes from the Mains and the computer knowledge test, so the written paper decides who is selected.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Allahabad High Court RO/ARO {YEAR} at a glance</caption>
                <tbody>
                  <tr><th scope="row">Recruiting body</th><td>High Court of Judicature at Allahabad</td></tr>
                  <tr><th scope="row">Exam conducted with</th><td>National Testing Agency (NTA)</td></tr>
                  <tr><th scope="row">Advertisement</th><td>No. 02/RO/ARO/CA/2026, dated 1 June 2026</td></tr>
                  <tr><th scope="row">Posts</th><td>RO 138, ARO 380, Computer Assistant 25</td></tr>
                  <tr><th scope="row">Age limit</th><td>21 to 35 years on 1 July 2026</td></tr>
                  <tr><th scope="row">Applications</th><td>1 to 21 June 2026 (closed)</td></tr>
                  <tr><th scope="row">Selection</th><td>Stage 1 prelims, Stage 2 Mains, Stage 3 computer test</td></tr>
                  <tr><th scope="row">Official website</th><td><a href="https://www.allahabadhighcourt.in/">allahabadhighcourt.in</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Selection process: stage labels and dates, no live status, so it stays correct */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">Allahabad High Court RO/ARO selection process {YEAR}</h2>
            <p className="sec-sub">Three stages, one after another. Only Stage 2 (Mains) and Stage 3 (computer test) count towards the final merit list.</p>
            <ol className="stages">
              {STAGES.map((s) => (
                <li key={s.n} className="stage">
                  <span className="stamp">{s.n}</span>
                  <p className="stage-n">{YEAR} cycle</p>
                  <h3>{s.name}</h3>
                  <p className="stage-type">{s.type}</p>
                  <ul className="stage-facts">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                  <p className="stage-note">{s.note}</p>
                  <p className="stage-help">{s.help ? <>On Examstone: {s.help}</> : <>Practise typing separately before this stage.</>}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Mains pattern */}
        <section className="xp-sec" id="pattern">
          <div className="wrap">
            <h2 className="sec-h">RO/ARO Mains exam pattern {YEAR}</h2>
            <p className="sec-sub">The Mains is a 2-hour descriptive paper of {total} marks in five parts. Every part can be practised and marked on Examstone.</p>
            <div className="marks-bar" role="img" aria-label="Mains marks: essay 30, précis 30, translation 50, comprehension 40">
              {MAINS.map((m) => (
                <span key={m.sec} style={{ flexGrow: m.marks }} className={`mb-${m.sec.replace(/[^A-D]/g, '').toLowerCase()}`}>
                  <b>{m.marks}</b><i>{m.name.replace('Translation, ', '')}</i>
                </span>
              ))}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Section</th><th scope="col">Part</th><th scope="col">Language</th><th scope="col">Marks</th><th scope="col">On Examstone</th></tr></thead>
                <tbody>
                  {MAINS.map((m) => (
                    <tr key={m.sec}><td>{m.sec}</td><td>{m.name}{m.extra && <small> ({m.extra})</small>}</td><td>{m.lang}</td><td className="num">{m.marks}</td><td><span className="ok-tag">AI marked</span></td></tr>
                  ))}
                  <tr className="tot"><td colSpan={3}>Total, 2 hours</td><td className="num">{total}</td><td /></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 5. Vacancies and salary */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Vacancies and salary {YEAR}</h2>
            <p className="sec-sub">Post-wise vacancies for the {YEAR} recruitment and pay under the 7th Pay Commission, from the official advertisement. Vacancy numbers are the minimum and may change.</p>
            <div className="vac">
              {VACANCIES.map((v) => (
                <div className="vac-row" key={v.short}>
                  <div className="vac-name"><b>{v.post}</b><span>{v.pay}, {v.range}</span></div>
                  <div className="vac-bar"><span style={{ width: `${(v.count / maxVac) * 100}%` }} /></div>
                  <div className="vac-n">{v.count}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Prelims syllabus and eligibility */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Prelims syllabus {YEAR}</h2>
              <p className="xp-p">The Stage I paper is a general studies test of 200 objective questions in 3 hours, covering:</p>
              <ul className="syl">{SYLLABUS.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h2 className="sec-h">Eligibility and fees {YEAR}</h2>
              <ul className="elig">
                <li><b>Age</b><span>21 to 35 years on 1 July 2026, with relaxation for reserved categories as per rules.</span></li>
                <li><b>Education (Review Officer)</b><span>A bachelor&apos;s degree, plus a computer diploma or degree, an &lsquo;O&rsquo; Level or a CCC certificate.</span></li>
                <li><b>Typing</b><span>25 words per minute in English on computer, with knowledge of data entry and word processing.</span></li>
                <li><b>Fee</b><span>₹1,200 for General and OBC; ₹1,000 for SC, ST and EWS of Uttar Pradesh.</span></li>
              </ul>
              <p className="xp-small">Check the detailed advertisement for the Assistant Review Officer qualifications and all relaxations.</p>
            </div>
          </div>
        </section>

        {/* 7. Preparation plan */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">How to prepare for the RO/ARO Mains</h2>
            <p className="sec-sub">The Mains rewards practice more than reading. A simple plan for the weeks before the paper:</p>
            <ol className="steps">
              {PLAN_STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ol>
            <div className="xp-cta-line">
              <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
              <Link className="see" href="/#marking">See how an essay is marked</Link>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">RO/ARO {YEAR}: questions answered</h2>
              <p className="sec-sub">Still unsure? Message us on WhatsApp at {SITE.phone}.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <ExamGuides exam="allahabad-high-court-ro-aro" label="Allahabad High Court RO/ARO" />

        <section className="xp-source">
          <div className="wrap">
            <p>
              Last checked on {LAST_CHECKED} against the official <a href={OFFICIAL_AD}>abridged advertisement dated 1 June 2026</a> on allahabadhighcourt.in.
              The exam scheme follows the detailed advertisement. Dates and rules can change: always confirm on the official website.
            </p>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>The Mains decides the merit list. Start practising it today.</h2>
              <p>Pass from ₹{PLANS[0].price}. Registration is free.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/plans')}>Get the RO/ARO pass</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
