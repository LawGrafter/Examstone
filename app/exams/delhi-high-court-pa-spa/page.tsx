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
 * Delhi High Court Senior Personal Assistant / Personal Assistant 2026 exam page.
 * Official source: Vacancy Notice, Senior Personal Assistant and Personal Assistant
 * Examination 2026, dated 5 September 2026 (delhihighcourt.nic.in) for posts, pay level,
 * age, qualifications, fees and the scheme of examination. The descriptive paper split
 * matches the app's lib/exam-config-2026.ts. Re-check when the next notice is published.
 */

const SLUG = 'delhi-high-court-pa-spa'
const URL = `${SITE.url}/exams/${SLUG}/`
/** Recruitment cycle shown on the page. Change with the next notification. */
const YEAR = 2026
const LAST_CHECKED = '19 December 2026'
const OFFICIAL_NOTICE = 'https://www.delhihighcourt.nic.in/files/2026-09/recuritment/vacancy_circular_for_spa.pdf'

const PLANS = [
  { months: 1, price: 299, mrp: MRP[0], credits: 150 },
  { months: 2, price: 499, mrp: MRP[1], credits: 300, couponOff: COUPON_OFF[2] },
  { months: 3, price: 699, mrp: MRP[2], credits: 450, couponOff: COUPON_OFF[3] },
]

const INCLUDED = ['Essay writing', 'Letter writing', 'Grammar and comprehension', 'Translation'] as const

const VACANCIES = [
  { post: 'Senior Personal Assistant', short: 'SPA', count: 117, pay: 'Group B, Level 8', range: '₹47,600 to ₹1,51,100', split: 'UR 43, EWS 14, OBC-NCL 32, SC 16, ST 12' },
  { post: 'Personal Assistant', short: 'PA', count: 33, pay: 'Group B, Level 7', range: '₹44,900 to ₹1,42,400', split: 'EWS 7, OBC-NCL 16, SC 5, ST 5 (no unreserved post)' },
]

const STAGES = [
  {
    n: 'Stage 1',
    name: 'English typing test',
    type: 'On computer, qualifying only',
    facts: ['40 wpm', '10 minutes', 'Up to 3% mistakes'],
    note: 'Marks do not count; you only need to pass.',
    help: '',
  },
  {
    n: 'Stage 2',
    name: 'English shorthand test',
    type: 'Dictation, then transcription',
    facts: ['5 min dictation', '45 min to transcribe', '120 / 110 marks'],
    note: 'SPA: 550 words, 120 marks. PA: 500 words, 110 marks. Up to 5% mistakes allowed.',
    help: '',
  },
  {
    n: 'Stage 3',
    name: 'Main (descriptive) exam',
    type: 'Written paper in English',
    facts: ['5 parts', '100 marks', '2 hours'],
    note: 'Counts towards the final merit list. Same paper for SPA and PA.',
    help: 'Every part practised with AI marking',
  },
  {
    n: 'Stage 4',
    name: 'Interview',
    type: 'Personal interview',
    facts: ['15 marks', 'No minimum'],
    note: 'Counts towards the final merit list.',
    help: '',
  },
]

const MAINS = [
  { cls: 'a', name: 'Essay writing', extra: 'About 250 words', marks: 40 },
  { cls: 'b', name: 'Letter writing', extra: 'Official or formal letter', marks: 15 },
  { cls: 'd', name: 'Grammar and comprehension', extra: 'Passage and grammar questions', marks: 25 },
  { cls: 'c', name: 'Translation, Hindi to English', extra: '', marks: 10 },
  { cls: 'c', name: 'Translation, English to Hindi', extra: '', marks: 10 },
]

const MERIT = [
  { post: 'Senior Personal Assistant', shorthand: 120, mains: 100, interview: 15 },
  { post: 'Personal Assistant', shorthand: 110, mains: 100, interview: 15 },
]

const SKILLS = [
  ['Shorthand speed', '110 wpm', '100 wpm'],
  ['Dictation', '550 words in 5 minutes', '500 words in 5 minutes'],
  ['Transcription time', '45 minutes', '45 minutes'],
  ['Shorthand marks', '120', '110'],
  ['Mistakes allowed', 'Up to 27.5 (5%)', 'Up to 25 (5%)'],
  ['Typing speed', '40 wpm', '40 wpm'],
] as const

const PLAN_STEPS = [
  ['Learn the format', 'Read one model essay, letter and translation, and note the word limits and marks of each part.'],
  ['Write daily, in exam time', 'One essay or letter a day, plus a short translation passage in each direction.'],
  ['Read the feedback', 'Fix the one thing each evaluation flags, such as structure or grammar, before writing the next answer.'],
  ['Sit full papers', 'In the last two weeks, write the whole 100-mark paper in 2 hours, twice a week, alongside your shorthand practice.'],
]

const FAQS: [string, string][] = [
  ['What is the Delhi High Court PA/SPA exam?', 'It is the recruitment examination of the High Court of Delhi for Senior Personal Assistant (SPA) and Personal Assistant (PA) posts. The 2026 cycle was notified on 5 September 2026 for 150 posts: 117 SPA and 33 PA.'],
  ['What is the exam pattern for Delhi High Court PA/SPA 2026?', 'There are four stages: an English typing test (qualifying, 40 wpm), an English shorthand test (120 marks for SPA, 110 for PA), a 100-mark descriptive Main exam of 2 hours, and a 15-mark interview.'],
  ['What is asked in the Delhi High Court PA/SPA descriptive paper?', 'The 100-mark paper has an essay of about 250 words (40 marks), letter writing (15), grammar and comprehension (25), Hindi to English translation (10) and English to Hindi translation (10). It is written in 2 hours.'],
  ['How is the final merit list prepared?', 'Typing is qualifying only. The merit list adds the shorthand test, the descriptive exam and the interview: out of 235 for SPA (120 + 100 + 15) and 225 for PA (110 + 100 + 15).'],
  ['What shorthand speed is needed for Delhi High Court SPA and PA?', 'SPA needs 110 words per minute and PA needs 100 words per minute in English shorthand. Both need 40 words per minute in English typing on computer.'],
  ['What is the salary of a Delhi High Court Senior Personal Assistant?', 'SPA is a Group B post in Level 8 of the 7th Pay Commission matrix (₹47,600 to ₹1,51,100) and PA is in Level 7 (₹44,900 to ₹1,42,400), plus allowances.'],
  ['What is the age limit for Delhi High Court PA/SPA 2026?', 'Candidates must be 18 to 32 years old on 1 January 2026, with relaxation for reserved categories as per the rules. A graduate degree is required for both posts.'],
  ['Is Examstone connected to the Delhi High Court?', 'No. Examstone is an independent practice platform run by Atvicon Technologies. Examstone covers the descriptive paper; it does not provide shorthand or typing practice. Always confirm dates and rules on delhihighcourt.nic.in.'],
]

export const metadata: Metadata = withSocial({
  title: 'Delhi High Court PA SPA 2026 Exam Pattern',
  description:
    'Delhi High Court PA/SPA 2026: 150 posts, 4 stages, 100-mark descriptive paper, shorthand speeds and salary. Practise essay, letter and translation.',
  alternates: { canonical: `/exams/${SLUG}/` },
}, '/exams/delhi-high-court-pa-spa/', 'article')

export default function DhcPaSpaPage() {
  const total = MAINS.reduce((a, m) => a + m.marks, 0)
  const maxVac = Math.max(...VACANCIES.map((v) => v.count))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      examWebPageLd(`/exams/${SLUG}/`, metadata.title as string, metadata.description as string, 'Delhi High Court Senior Personal Assistant and Personal Assistant examination'),
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Exams', item: `${SITE.url}/#exams` },
          { '@type': 'ListItem', position: 3, name: 'Delhi High Court PA/SPA', item: URL },
        ],
      },
      {
        '@type': 'Product',
        name: 'Examstone Delhi High Court PA/SPA pass',
        description: 'AI-marked practice for the Delhi High Court Senior Personal Assistant and Personal Assistant descriptive paper.',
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#exams">Exams</Link><span aria-hidden="true">/</span><span>Delhi High Court PA/SPA</span>
              </nav>
              <p className="xp-court">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z" /></svg>
                High Court of Delhi
              </p>
              <h1>Delhi High Court PA/SPA {YEAR} preparation</h1>
              <p className="xp-lede">AI-marked practice for every part of the 100-mark descriptive paper for Senior Personal Assistant and Personal Assistant: essay, letter, grammar and comprehension, and Hindi–English translation.</p>
              <div className="xp-status">
                <span className="st done">Updated for the {YEAR} notification</span>
                <span className="st next">One pass for SPA and PA</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[`/exams/${SLUG}/`]}>{shortDate(UPDATED[`/exams/${SLUG}/`])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/plans')}>Get the PA/SPA pass</a>
                <a className="btn btn-line" href="#pattern">See the exam pattern</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Posts</dt><dd>150</dd></div>
                <div><dt>Paper marks</dt><dd>100</dd></div>
                <div><dt>Stages</dt><dd>4</dd></div>
                <div><dt>SPA pay level</dt><dd>8</dd></div>
              </dl>
            </div>

            <aside className="xp-pass" aria-label="PA/SPA pass pricing">
              <header className="xp-pass-top"><span>Examstone pass</span><span>DHC-PASPA-26</span></header>
              <div className="xp-pass-body">
                <h2>PA/SPA descriptive pass</h2>
                <p className="xp-inc-l">Every part of the 100-mark paper</p>
                <ul className="epass-tags xp-tags">
                  {INCLUDED.map((t) => <li key={t}>{t}</li>)}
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
              <h2 className="sec-h">What is the Delhi High Court PA/SPA exam?</h2>
              <p className="xp-answer">
                The Delhi High Court PA/SPA exam is the recruitment examination of the High Court of Delhi for <strong>Senior Personal Assistant</strong> and <strong>Personal Assistant</strong> posts. The 2026 cycle, notified on 5 September 2026, has <strong>150 posts</strong> and four stages: a typing test, a shorthand test, a 100-mark descriptive exam and an interview.
              </p>
              <p className="xp-p">Typing only qualifies you. The merit list is built from the shorthand test, the descriptive paper and the interview, so a strong written paper can move you well up the list even when shorthand scores are close.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Delhi High Court PA/SPA {YEAR} at a glance</caption>
                <tbody>
                  <tr><th scope="row">Recruiting body</th><td>High Court of Delhi, New Delhi</td></tr>
                  <tr><th scope="row">Exam name</th><td>Senior Personal Assistant and Personal Assistant Examination {YEAR}</td></tr>
                  <tr><th scope="row">Vacancy notice</th><td>Dated 5 September 2026</td></tr>
                  <tr><th scope="row">Posts</th><td>SPA 117, PA 33</td></tr>
                  <tr><th scope="row">Age limit</th><td>18 to 32 years on 1 January 2026</td></tr>
                  <tr><th scope="row">Qualification</th><td>Graduate, with English shorthand and typing</td></tr>
                  <tr><th scope="row">Selection</th><td>Typing, shorthand, descriptive exam, interview</td></tr>
                  <tr><th scope="row">Official website</th><td><a href="https://delhihighcourt.nic.in/">delhihighcourt.nic.in</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Selection process: stage labels only, so it stays correct every year */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">Delhi High Court PA/SPA selection process {YEAR}</h2>
            <p className="sec-sub">Four stages, one after another. Stages 2, 3 and 4 count towards the final merit list; the typing test is qualifying only.</p>
            <ol className="stages four">
              {STAGES.map((s) => (
                <li key={s.n} className="stage">
                  <span className="stamp">{s.n}</span>
                  <p className="stage-n">{YEAR} cycle</p>
                  <h3>{s.name}</h3>
                  <p className="stage-type">{s.type}</p>
                  <ul className="stage-facts">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                  <p className="stage-note">{s.note}</p>
                  <p className="stage-help">{s.help ? <>On Examstone: {s.help}</> : <>Prepare for this stage separately.</>}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Descriptive paper pattern */}
        <section className="xp-sec" id="pattern">
          <div className="wrap">
            <h2 className="sec-h">PA/SPA descriptive exam pattern {YEAR}</h2>
            <p className="sec-sub">Stage 3 is a 2-hour paper of {total} marks in five parts, the same for both posts. Every part can be practised and marked on Examstone.</p>
            <div className="marks-bar" role="img" aria-label="Descriptive paper marks: essay 40, letter 15, grammar and comprehension 25, translation 20">
              {MAINS.map((m) => (
                <span key={m.name} style={{ flexGrow: m.marks }} className={`mb-${m.cls}`}>
                  <b>{m.marks}</b><i>{m.name.replace('Translation, ', '')}</i>
                </span>
              ))}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Part</th><th scope="col">What you write</th><th scope="col">Marks</th><th scope="col">On Examstone</th></tr></thead>
                <tbody>
                  {MAINS.map((m) => (
                    <tr key={m.name}><td>{m.name}</td><td>{m.extra || 'Passage translation'}</td><td className="num">{m.marks}</td><td><span className="ok-tag">AI marked</span></td></tr>
                  ))}
                  <tr className="tot"><td colSpan={2}>Total, 2 hours</td><td className="num">{total}</td><td /></tr>
                </tbody>
              </table>
            </div>
            <p className="xp-small">The notice also sets minimum qualifying marks for this paper, with a lower minimum for reserved categories. Check the official notice for the exact figures.</p>
          </div>
        </section>

        {/* 5. Final merit */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">How the final merit is calculated</h2>
              <p className="xp-p">The typing test only qualifies you. The final merit list adds three scores, and ties are broken by shorthand marks first, then descriptive marks, then interview marks.</p>
              <p className="xp-p">The descriptive paper is 100 of the 235 marks for SPA and 100 of the 225 marks for PA, more than 40% of the total.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <caption>Merit marks by post</caption>
                <thead><tr><th scope="col">Post</th><th scope="col">Shorthand</th><th scope="col">Descriptive</th><th scope="col">Interview</th><th scope="col">Total</th></tr></thead>
                <tbody>
                  {MERIT.map((r) => (
                    <tr key={r.post}><td>{r.post}</td><td className="num">{r.shorthand}</td><td className="num">{r.mains}</td><td className="num">{r.interview}</td><td className="num"><b>{r.shorthand + r.mains + r.interview}</b></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Vacancies and salary */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">Vacancies and salary {YEAR}</h2>
            <p className="sec-sub">Post-wise vacancies for the {YEAR} recruitment and pay under the 7th Pay Commission, from the official notice. The court also prepares a panel for future vacancies.</p>
            <div className="vac">
              {VACANCIES.map((v) => (
                <div className="vac-row" key={v.short}>
                  <div className="vac-name"><b>{v.post}</b><span>{v.pay}, {v.range}</span><span>{v.split}</span></div>
                  <div className="vac-bar"><span style={{ width: `${(v.count / maxVac) * 100}%` }} /></div>
                  <div className="vac-n">{v.count}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Skill tests and eligibility */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Shorthand and typing {YEAR}: SPA vs PA</h2>
              <div className="xp-table-wrap">
                <table className="xp-table xp-wide">
                  <thead><tr><th scope="col">Test</th><th scope="col">SPA</th><th scope="col">PA</th></tr></thead>
                  <tbody>
                    {SKILLS.map(([k, a, b]) => <tr key={k}><td>{k}</td><td>{a}</td><td>{b}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <p className="xp-small">Each shorthand mistake costs 4 marks and each half mistake 2 marks. Going over the allowed mistakes disqualifies you. Examstone does not cover shorthand or typing.</p>
            </div>
            <div>
              <h2 className="sec-h">Eligibility and fees {YEAR}</h2>
              <ul className="elig">
                <li><b>Age</b><span>18 to 32 years on 1 January 2026, with relaxation for reserved categories as per rules.</span></li>
                <li><b>Education</b><span>A graduate degree from a recognised university, for both posts.</span></li>
                <li><b>Skills</b><span>English shorthand at 110 wpm (SPA) or 100 wpm (PA), and English typing at 40 wpm on computer.</span></li>
                <li><b>Fee</b><span>₹1,500 for General, OBC-NCL and EWS; ₹1,300 for SC, ST and eligible PwBD candidates, plus transaction charges. A separate application is needed for each post.</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Preparation plan */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">How to prepare for the PA/SPA descriptive paper</h2>
            <p className="sec-sub">Most candidates spend their time on shorthand and leave the written paper to the end. A simple plan for the weeks before it:</p>
            <ol className="steps">
              {PLAN_STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ol>
            <div className="xp-cta-line">
              <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
              <Link className="see" href="/#letter">See how a letter is marked</Link>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="xp-sec xp-mist">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">PA/SPA {YEAR}: questions answered</h2>
              <p className="sec-sub">Still unsure? Message us on WhatsApp at {SITE.phone}.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <ExamGuides exam="delhi-high-court-pa-spa" label="Delhi High Court PA/SPA" />

        <section className="xp-source">
          <div className="wrap">
            <p>
              Last checked on {LAST_CHECKED} against the official <a href={OFFICIAL_NOTICE}>vacancy notice dated 5 September 2026</a> on delhihighcourt.nic.in.
              Dates and rules can change: always confirm on the official website.
            </p>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>The written paper is 100 marks of your merit. Start practising it today.</h2>
              <p>Pass from ₹{PLANS[0].price}. Registration is free.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/plans')}>Get the PA/SPA pass</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
