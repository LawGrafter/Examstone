import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SoonPass from '@/components/SoonPass'
import { SITE, appLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate, examWebPageLd } from '@/lib/updated'
import ExamGuides from '@/components/ExamGuides'

/*
 * DSSSB Delhi District Courts SPA / PA / JJA 2026 exam page. The pass is not on sale yet.
 * Official source: DSSSB Vacancy Notice / Advertisement No. 04/2026 (Combined Examination 2026),
 * F.No.1(452)/P&P/DSSSB/2026/Advt./5114 dated 30 September 2026 (dsssb.delhi.gov.in), for
 * vacancies, pay, age, qualifications, fees, the four-tier scheme, qualifying marks and merit.
 * Process Server and Peon posts in the same notice are left out (no descriptive paper).
 */

const SLUG = 'dsssb-delhi-district-courts'
const URL = `${SITE.url}/exams/${SLUG}/`
/** Recruitment cycle shown on the page. Change with the next notification. */
const YEAR = 2026
const LAST_CHECKED = '19 December 2026'
const OFFICIAL_NOTICE = 'https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_adv_1.pdf'

const INCLUDED = ['Tier I mock tests', 'Essay', 'Grammar', 'Translation'] as const

const VACANCIES = [
  { post: 'Senior Personal Assistant', short: 'SPA', code: '805/26', count: 27, pay: 'Group B, Level 8 (old Grade Pay ₹4,800)', split: 'UR 10, OBC 8, SC 3, ST 5, EWS 1' },
  { post: 'Personal Assistant', short: 'PA', code: '805/26', count: 206, pay: 'Group B, Level 7 (old Grade Pay ₹4,600)', split: 'UR 43, OBC 56, SC 51, ST 40, EWS 16 (District Courts 189, Family Courts 17)' },
  { post: 'Junior Judicial Assistant', short: 'JJA', code: '806/26', count: 174, pay: 'Group C, Level 5 (old Grade Pay ₹2,800)', split: 'UR 70, OBC 47, SC 26, ST 14, EWS 17 (District Courts 151, Family Courts 23)' },
]

const STAGES = [
  {
    n: 'Tier I',
    name: 'Objective exam (MCQ)',
    type: 'Screening, in English',
    facts: ['90 Qs SPA/PA', '120 Qs JJA', '¼ negative'],
    note: 'Up to 25 times the vacancies move on to Tier II. Marks do not count in the final merit.',
    help: 'Full Tier I mock tests',
  },
  {
    n: 'Tier II',
    name: 'Descriptive test',
    type: 'Essay, grammar and translation',
    facts: ['75 marks SPA/PA', '100 marks JJA'],
    note: 'Counts towards the final merit list, together with the interview.',
    help: 'Every part practised with AI marking',
  },
  {
    n: 'Tier III',
    name: 'Skill test',
    type: 'Shorthand and typing',
    facts: ['Qualifying', '40 wpm typing'],
    note: 'SPA and PA take shorthand and typing; JJA takes typing only.',
    help: '',
  },
  {
    n: 'Tier IV',
    name: 'Interview',
    type: 'By the Delhi District Courts',
    facts: ['No minimum'],
    note: 'Counts towards the final merit list, together with Tier II.',
    help: '',
  },
]

const TIER1 = [
  ['General English and Comprehension', 50, 60],
  ['General Knowledge, with current affairs', 20, 30],
  ['General Intelligence', 20, 30],
] as const

const TIER2 = {
  pa: { label: 'SPA and PA', total: 75, time: '90 minutes', parts: [
    { cls: 'a', name: 'Essay', what: 'About 250 words', marks: 30 },
    { cls: 'b', name: 'Grammar', what: 'Grammar questions', marks: 25 },
    { cls: 'c', name: 'Translation', what: 'Short passage, ~20 words', marks: 20 },
  ] },
  jja: { label: 'JJA', total: 100, time: '120 minutes', parts: [
    { cls: 'a', name: 'Essay', what: 'About 300 words', marks: 50 },
    { cls: 'b', name: 'Grammar', what: 'Grammar questions', marks: 30 },
    { cls: 'c', name: 'Translation', what: 'Short passage, ~25 words', marks: 20 },
  ] },
}

const SKILLS = [
  ['Shorthand speed', '110 wpm', '100 wpm', 'Not required'],
  ['Dictation', '550 words in 5 minutes', '500 words in 5 minutes', '–'],
  ['Transcription time', '40 minutes', '40 minutes', '–'],
  ['Mistakes allowed', '22 (4%)', '20 (4%)', '–'],
  ['Typing speed', '40 wpm', '40 wpm', '40 wpm'],
] as const

const PLAN_STEPS = [
  ['Clear the Tier I filter', 'Only 25 times the vacancies get through. Take timed mocks with negative marking and build your English and reasoning speed.'],
  ['Start Tier II early', 'Tier II is half of what decides your rank. Write one essay a week from the start, not after the Tier I result.'],
  ['Drill grammar and translation', 'A short grammar set and one translation passage a day, checked and corrected, adds up to easy marks.'],
  ['Write to the clock', 'In the last weeks, write the full Tier II paper in 90 minutes (120 for JJA), and keep your shorthand and typing practice going alongside.'],
]

const FAQS: [string, string][] = [
  ['What is the DSSSB Delhi District Courts exam 2026?', 'It is the DSSSB Combined Examination 2026 under Advertisement No. 04/2026, for posts in the Delhi District and Sessions Courts and Family Courts. The descriptive posts are Senior Personal Assistant (27), Personal Assistant (206) and Junior Judicial Assistant (174). The same notice also covers Process Server and Peon posts, 641 posts in all.'],
  ['What is the exam pattern for DSSSB SPA, PA and JJA 2026?', 'Four tiers: Tier I objective MCQ, Tier II descriptive test in English, Tier III skill test (shorthand and typing for SPA and PA, typing for JJA) and Tier IV interview by the Delhi District Courts.'],
  ['What is asked in the DSSSB Tier II descriptive paper?', 'For SPA and PA: a 250-word essay (30 marks), grammar (25) and translation (20), 75 marks in 90 minutes. For JJA: a 300-word essay (50), grammar (30) and translation (20), 100 marks in 120 minutes.'],
  ['How is the final merit list made?', 'The final merit list is prepared by the Delhi District Courts from the combined marks of Tier II (descriptive) and Tier IV (interview). Tier I screens candidates and the skill test is qualifying.'],
  ['Is there negative marking in DSSSB Tier I?', 'Yes. Each correct answer earns 1 mark and each wrong answer loses 0.25 mark. Tier I has 90 questions in 90 minutes for SPA and PA, and 120 questions in 120 minutes for JJA.'],
  ['What are the minimum qualifying marks?', 'In Tier I and Tier II, 50% for UR and EWS candidates and 45% for OBC (Delhi), SC, ST, PwBD and ex-servicemen.'],
  ['What is the age limit for DSSSB SPA, PA and JJA 2026?', '18 to 27 years on 1 June 2026, with relaxation as per rules: 5 years for SC and ST, 3 years for OBC, 10 years for PwBD, among others.'],
  ['What shorthand speed is needed for DSSSB SPA and PA?', 'SPA needs 110 wpm and PA 100 wpm in English shorthand, with typing at 40 wpm. JJA needs typing at 40 wpm on computer, and no shorthand.'],
  ['Is Examstone connected to DSSSB or the Delhi District Courts?', 'No. Examstone is an independent practice platform run by Atvicon Technologies. Examstone covers Tier I and Tier II; it does not provide shorthand or typing practice. Always confirm dates and rules on dsssb.delhi.gov.in.'],
]

export const metadata: Metadata = withSocial({
  title: 'DSSSB District Court 2026: SPA, PA, JJA Pattern',
  description:
    'DSSSB Advt 04/2026: 27 SPA, 206 PA and 174 JJA posts in Delhi District Courts. Tier I and Tier II pattern, salary, eligibility and AI-marked practice.',
  alternates: { canonical: `/exams/${SLUG}/` },
}, '/exams/dsssb-delhi-district-courts/', 'article')

function Tier2Block({ t }: { t: (typeof TIER2)['pa'] }) {
  return (
    <div className="t2">
      <p className="t2-h"><b>{t.label}</b><span>{t.total} marks · {t.time}</span></p>
      <div className="marks-bar" role="img" aria-label={`${t.label} Tier II marks: ${t.parts.map((p) => `${p.name} ${p.marks}`).join(', ')}`}>
        {t.parts.map((p) => (
          <span key={p.name} style={{ flexGrow: p.marks }} className={`mb-${p.cls}`}><b>{p.marks}</b><i>{p.name}</i></span>
        ))}
      </div>
      <div className="xp-table-wrap">
        <table className="xp-table xp-wide">
          <thead><tr><th scope="col">Part</th><th scope="col">What you write</th><th scope="col">Marks</th><th scope="col">On Examstone</th></tr></thead>
          <tbody>
            {t.parts.map((p) => (
              <tr key={p.name}><td>{p.name}</td><td>{p.what}</td><td className="num">{p.marks}</td><td><span className="ok-tag">AI marked</span></td></tr>
            ))}
            <tr className="tot"><td colSpan={2}>Total</td><td className="num">{t.total}</td><td /></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function DsssbDistrictCourtsPage() {
  const maxVac = Math.max(...VACANCIES.map((v) => v.count))
  const totalPosts = VACANCIES.reduce((a, v) => a + v.count, 0)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      examWebPageLd(`/exams/${SLUG}/`, metadata.title as string, metadata.description as string, 'DSSSB Delhi District Courts Senior Personal Assistant, Personal Assistant and Junior Judicial Assistant examination'),
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Exams', item: `${SITE.url}/#exams` },
          { '@type': 'ListItem', position: 3, name: 'Delhi District Courts SPA/PA/JJA', item: URL },
        ],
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
        {/* 1. Pass first (coming soon) */}
        <section className="xp-hero">
          <div className="wrap xp-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#exams">Exams</Link><span aria-hidden="true">/</span><span>Delhi District Courts</span>
              </nav>
              <p className="xp-court">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z" /></svg>
                Delhi District Courts · DSSSB Advt 04/2026
              </p>
              <h1>DSSSB Delhi District Courts SPA, PA and JJA {YEAR}</h1>
              <p className="xp-lede">Tier I mock tests, and AI marking for the Tier II descriptive paper (essay, grammar and translation), the paper that decides your rank alongside the interview.</p>
              <div className="xp-status">
                <span className="st done">Updated for Advt 04/{YEAR}</span>
                <span className="st next">Pass coming soon. Register free now</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[`/exams/${SLUG}/`]}>{shortDate(UPDATED[`/exams/${SLUG}/`])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#pattern">See the exam pattern</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>SPA, PA, JJA posts</dt><dd>{totalPosts}</dd></div>
                <div><dt>Tiers</dt><dd>4</dd></div>
                <div><dt>Tier II, SPA/PA</dt><dd>75</dd></div>
                <div><dt>SPA pay level</dt><dd>8</dd></div>
              </dl>
            </div>

            <aside className="xp-pass is-soon" aria-label="Delhi District Courts pass">
              <header className="xp-pass-top"><span>Coming soon</span><span>DSSSB-DC-04-26</span></header>
              <div className="xp-pass-body">
                <h2>Delhi District Courts pass</h2>
                <p className="xp-inc-l">For SPA, PA and JJA: Tier I and Tier II</p>
                <ul className="epass-tags xp-tags">
                  {INCLUDED.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <div className="xp-pass-stub">
                <SoonPass exam="Delhi District Courts (DSSSB)" />
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Overview: answer first, for search and AI summaries */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is the DSSSB Delhi District Courts exam?</h2>
              <p className="xp-answer">
                It is the DSSSB Combined Examination {YEAR} (Advertisement No. 04/{YEAR}) for the <strong>Delhi District and Sessions Courts and Family Courts</strong>. It fills <strong>{totalPosts} posts</strong> of Senior Personal Assistant, Personal Assistant and Junior Judicial Assistant through four tiers: an MCQ exam, a descriptive test, a skill test and an interview.
              </p>
              <p className="xp-p">Tier I only screens you. The final merit list adds just two things: your Tier II descriptive marks and your interview. A strong essay, clean grammar and an accurate translation are what move you up the list.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>DSSSB Delhi District Courts {YEAR} at a glance</caption>
                <tbody>
                  <tr><th scope="row">Recruiting body</th><td>Delhi Subordinate Services Selection Board (DSSSB)</td></tr>
                  <tr><th scope="row">Notice</th><td>Advt No. 04/{YEAR}, dated 30 September 2026</td></tr>
                  <tr><th scope="row">Posts</th><td>SPA 27, PA 206, JJA 174</td></tr>
                  <tr><th scope="row">Post codes</th><td>805/26 (SPA, PA), 806/26 (JJA)</td></tr>
                  <tr><th scope="row">Age limit</th><td>18 to 27 years on 1 June 2026</td></tr>
                  <tr><th scope="row">Qualification</th><td>Graduate, with shorthand (SPA, PA) or typing (JJA)</td></tr>
                  <tr><th scope="row">Selection</th><td>Tier I, Tier II, skill test, interview</td></tr>
                  <tr><th scope="row">Merit</th><td>Tier II + interview</td></tr>
                  <tr><th scope="row">Official website</th><td><a href="https://dsssb.delhi.gov.in/">dsssb.delhi.gov.in</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Selection process: tier labels only, so it stays correct every year */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">DSSSB SPA, PA and JJA selection process {YEAR}</h2>
            <p className="sec-sub">Four tiers, one after another. Only Tier II and Tier IV count towards the final merit list.</p>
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

        {/* 4. Tier II pattern */}
        <section className="xp-sec" id="pattern">
          <div className="wrap">
            <h2 className="sec-h">Tier II descriptive exam pattern {YEAR}</h2>
            <p className="sec-sub">A written test in English with three items. It is longer for JJA than for SPA and PA. Every part can be practised and marked on Examstone.</p>
            <div className="t2-grid">
              <Tier2Block t={TIER2.pa} />
              <Tier2Block t={TIER2.jja} />
            </div>
            <div className="xp-rules">
              <p><b>50%</b><span>minimum in Tier I and II for UR and EWS</span></p>
              <p><b>45%</b><span>for OBC (Delhi), SC, ST, PwBD and ex-servicemen</span></p>
              <p><b>10×</b><span>the vacancies move from Tier II to the skill test</span></p>
            </div>
          </div>
        </section>

        {/* 5. Tier I pattern */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Tier I exam pattern {YEAR}</h2>
              <p className="xp-p">An objective paper in English only. Each right answer earns 1 mark and each wrong answer loses 0.25. Up to 25 times the vacancies are called for Tier II.</p>
              <p className="xp-p">Tier I marks do not count in the final merit, but you must clear its minimum to reach Tier II.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <caption>Questions by section</caption>
                <thead><tr><th scope="col">Section</th><th scope="col">SPA, PA</th><th scope="col">JJA</th></tr></thead>
                <tbody>
                  {TIER1.map(([s, a, b]) => <tr key={s}><td>{s}</td><td className="num">{a}</td><td className="num">{b}</td></tr>)}
                  <tr className="tot"><td>Total questions (1 mark each)</td><td className="num">90</td><td className="num">120</td></tr>
                  <tr><td>Time</td><td className="num">90 min</td><td className="num">120 min</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Vacancies and salary */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">Vacancies and salary {YEAR}</h2>
            <p className="sec-sub">Post-wise vacancies for the {YEAR} recruitment, including backlog, from the official notice. DSSSB says these numbers may change.</p>
            <div className="vac">
              {VACANCIES.map((v) => (
                <div className="vac-row" key={v.short}>
                  <div className="vac-name"><b>{v.post}</b><span>{v.pay}</span><span>{v.split}</span></div>
                  <div className="vac-bar"><span style={{ width: `${(v.count / maxVac) * 100}%` }} /></div>
                  <div className="vac-n">{v.count}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Skill test and eligibility */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Tier III skill test {YEAR}</h2>
              <div className="xp-table-wrap">
                <table className="xp-table xp-wide">
                  <thead><tr><th scope="col">Test</th><th scope="col">SPA</th><th scope="col">PA</th><th scope="col">JJA</th></tr></thead>
                  <tbody>
                    {SKILLS.map(([k, a, b, c]) => <tr key={k}><td>{k}</td><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <p className="xp-small">The skill test is qualifying. For shorthand, two attempts are allowed and the better one counts. Examstone does not cover shorthand or typing.</p>
            </div>
            <div>
              <h2 className="sec-h">Eligibility and fees {YEAR}</h2>
              <ul className="elig">
                <li><b>Age</b><span>18 to 27 years on 1 June 2026. Relaxation: SC and ST 5 years, OBC 3 years, PwBD 10 years, and others as per rules.</span></li>
                <li><b>SPA</b><span>Graduate, English shorthand at 110 wpm and typing at 40 wpm.</span></li>
                <li><b>PA</b><span>Graduate, English shorthand at 100 wpm, typing at 40 wpm and computer knowledge.</span></li>
                <li><b>JJA</b><span>Graduate, typing at 40 wpm on computer.</span></li>
                <li><b>Fee</b><span>₹100. Women, SC, ST, PwBD and eligible ex-servicemen pay nothing.</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Preparation plan */}
        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">How to prepare for DSSSB Tier I and Tier II</h2>
            <p className="sec-sub">Most candidates prepare for Tier I and only open an essay book after the result. A plan that prepares both at once:</p>
            <ol className="steps">
              {PLAN_STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ol>
            <div className="xp-cta-line">
              <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
              <Link className="see" href="/#marking">See how an essay is marked</Link>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="xp-sec xp-mist">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">DSSSB Delhi District Courts {YEAR}: questions answered</h2>
              <p className="sec-sub">Still unsure? Message us on WhatsApp at {SITE.phone}.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <ExamGuides exam="dsssb-delhi-district-courts" label="DSSSB Delhi District Courts" />

        <section className="xp-source">
          <div className="wrap">
            <p>
              Last checked on {LAST_CHECKED} against the official <a href={OFFICIAL_NOTICE}>DSSSB Advertisement No. 04/2026 dated 30 September 2026</a> on dsssb.delhi.gov.in.
              Dates and rules can change: always confirm on the official website.
            </p>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>Tier II and the interview decide your rank. Start writing now.</h2>
              <p>Register for free and we will tell you the day the Delhi District Courts pass opens.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
