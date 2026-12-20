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
 * Punjab Court Clerk (District Courts of Punjab) 2026 exam page. The pass is not on sale yet.
 * Official source: SSSC Employment Notice No. 37C/SSSC/PB/2026 dated 3 October 2026
 * (sssc.gov.in) for posts, pay, age, qualifications, fees, the CBT and CPT scheme, qualifying
 * marks and merit. Re-check when the next notice is published.
 */

const SLUG = 'punjab-court-clerk'
const URL = `${SITE.url}/exams/${SLUG}/`
/** Recruitment cycle shown on the page. Change with the next notification. */
const YEAR = 2026
const LAST_CHECKED = '19 December 2026'
const OFFICIAL_NOTICE = 'https://www.sssc.gov.in/storage/notices/Advt%20dated%2003.10.2026%20Pb%20Clerk.pdf'

const INCLUDED = ['CBT mock tests', 'Essay (150 words)', 'Letter', 'Précis', 'Punjabi to English translation'] as const

const STAGES = [
  {
    n: 'Stage 1',
    name: 'Online written exam (CBT)',
    type: 'Objective and subjective, on computer',
    facts: ['100 marks', '2 hours', '¼ negative'],
    note: 'The only stage that decides your merit. The English answers are typed on the computer.',
    help: 'Full mock tests, plus AI marking for the essay, letter, précis and translation',
  },
  {
    n: 'Stage 2',
    name: 'Computer Proficiency Test',
    type: 'Spreadsheet test and English typing',
    facts: ['Qualifying', '10 min spreadsheet', '30 wpm typing'],
    note: 'You need 4 of 10 in the spreadsheet test before your typing is checked. Marks do not count in merit.',
    help: '',
  },
  {
    n: 'Stage 3',
    name: 'Document check',
    type: 'Original documents and interaction',
    facts: ['No marks', 'Qualifying'],
    note: 'For candidates who clear the CBT and the CPT. Appointment follows if found suitable in all respects.',
    help: '',
  },
]

const CBT = [
  { cls: 'a', name: 'General Knowledge', kind: 'Objective', what: '50 questions, 1 mark each', marks: 50, ex: 'Mock tests' },
  { cls: 'b', name: 'English, objective', kind: 'Objective', what: '20 questions, 1 mark each', marks: 20, ex: 'Mock tests' },
  { cls: 'c', name: 'Essay', kind: 'Subjective', what: 'About 150 words, typed', marks: 10, ex: 'AI marked' },
  { cls: 'c', name: 'Letter', kind: 'Subjective', what: 'Formal or official letter, typed', marks: 5, ex: 'AI marked' },
  { cls: 'd', name: 'Précis', kind: 'Subjective', what: 'Shorten a passage, typed', marks: 5, ex: 'AI marked' },
  { cls: 'e', name: 'Translation', kind: 'Subjective', what: 'Punjabi to English, typed', marks: 10, ex: 'AI marked' },
]

const GK_TOPICS = [
  'Current affairs', 'Indian history', 'Indian polity and Constitution', 'Geography of India',
  'Indian economy', 'General science', 'Punjab: history, culture and geography', 'Sports and awards',
  'Books and authors', 'Important days', 'Computers basics', 'Abbreviations',
]
const ENG_TOPICS = [
  'Grammar and error spotting', 'Synonyms and antonyms', 'Idioms and phrases', 'One-word substitution',
  'Fill in the blanks', 'Sentence improvement', 'Active and passive voice', 'Spelling',
]

const PLAN_STEPS = [
  ['Take one full mock first', 'Sit a 2-hour mock to see where you stand in General Knowledge, objective English and the typed answers.'],
  ['Clear 33% in GK early', 'Your English answers are only checked if you score at least 33% in General Knowledge, so build GK every day.'],
  ['Type one answer a day', 'Alternate an essay, a letter, a précis and a Punjabi to English passage, typed in exam time, and fix what the feedback flags.'],
  ['Mock twice a week', 'In the last weeks, take full CBT mocks with negative marking, and practise spreadsheets and 30 wpm typing for the CPT.'],
]

const FAQS: [string, string][] = [
  ['What is the Punjab Court Clerk exam?', 'It is the recruitment of Clerks for the District Courts of Punjab, run by the Society for Centralized Recruitment of Staff in Subordinate Courts (SSSC) under the High Court of Punjab and Haryana. The 2026 notice, No. 37C/SSSC/PB/2026 dated 3 October 2026, is for 1,270 posts.'],
  ['What is the Punjab Court Clerk exam pattern 2026?', 'A 2-hour online written exam (CBT) of 100 marks: General Knowledge (50 objective questions), English objective (20 questions) and a 30-mark English subjective part with a 150-word essay (10), a letter (5), a précis (5) and Punjabi to English translation (10). It is followed by a qualifying Computer Proficiency Test and a document check.'],
  ['Is there negative marking in the Punjab Court Clerk exam?', 'Yes. A quarter mark is deducted for each wrong objective answer. Unattempted questions neither gain nor lose marks.'],
  ['How is the merit list prepared?', 'Merit is based only on CBT marks. The Computer Proficiency Test is qualifying and its marks do not count. If two candidates tie, the older one ranks higher, then alphabetical order decides.'],
  ['What are the qualifying marks?', 'You need at least 33% in each subject and 40% in aggregate in the CBT. The English subjective part is checked only if you score 33% or more in General Knowledge.'],
  ['Is the subjective part written on paper?', 'No. The essay, letter, précis and translation are typed on the computer during the CBT, so practise typing your answers, not just writing them.'],
  ['What is the salary of a Punjab Court Clerk?', 'The notice gives pay at Level 5, ₹29,200 a month for graduates, under the Punjab pay rules for appointments on or after 17 July 2020.'],
  ['What is the eligibility for Punjab Court Clerk 2026?', 'A BA, BSc or equivalent degree, Matriculation with Punjabi as a subject, and computer proficiency. Age is 18 to 37 years on 1 January 2026 for general candidates, with relaxation for reserved categories of Punjab.'],
  ['Is Examstone connected to the SSSC or the High Court?', 'No. Examstone is an independent practice platform run by Atvicon Technologies. Always confirm dates and rules on sssc.gov.in.'],
]

export const metadata: Metadata = withSocial({
  title: 'Punjab Court Clerk 2026: Exam Pattern, Syllabus',
  description:
    'Punjab Court Clerk 2026 (SSSC, 1,270 posts): 100-mark CBT pattern, typed English part, syllabus, salary and eligibility. Practise with AI marking.',
  alternates: { canonical: `/exams/${SLUG}/` },
}, '/exams/punjab-court-clerk/', 'article')

export default function PunjabClerkPage() {
  const total = CBT.reduce((a, m) => a + m.marks, 0)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      examWebPageLd(`/exams/${SLUG}/`, metadata.title as string, metadata.description as string, 'Punjab District Courts Clerk recruitment examination (SSSC)'),
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Exams', item: `${SITE.url}/#exams` },
          { '@type': 'ListItem', position: 3, name: 'Punjab Court Clerk', item: URL },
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#exams">Exams</Link><span aria-hidden="true">/</span><span>Punjab Court Clerk</span>
              </nav>
              <p className="xp-court">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M2 10l10-7 10 7z" /></svg>
                District Courts of Punjab · SSSC
              </p>
              <h1>Punjab Court Clerk {YEAR} preparation</h1>
              <p className="xp-lede">Mock tests for the 70 objective marks, and AI marking for the 30-mark typed English part: a 150-word essay, a letter, a précis and Punjabi to English translation.</p>
              <div className="xp-status">
                <span className="st done">Updated for the {YEAR} notification</span>
                <span className="st next">Pass coming soon. Register free now</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[`/exams/${SLUG}/`]}>{shortDate(UPDATED[`/exams/${SLUG}/`])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#pattern">See the exam pattern</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Posts</dt><dd>1,270</dd></div>
                <div><dt>CBT marks</dt><dd>100</dd></div>
                <div><dt>Stages</dt><dd>3</dd></div>
                <div><dt>Pay level</dt><dd>5</dd></div>
              </dl>
            </div>

            <aside className="xp-pass is-soon" aria-label="Punjab Court Clerk pass">
              <header className="xp-pass-top"><span>Coming soon</span><span>SSSC-PB-CLK-26</span></header>
              <div className="xp-pass-body">
                <h2>Punjab Court Clerk pass</h2>
                <p className="xp-inc-l">The whole 100-mark CBT, objective and typed</p>
                <ul className="epass-tags xp-tags">
                  {INCLUDED.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <div className="xp-pass-stub">
                <SoonPass exam="Punjab Court Clerk" />
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Overview: answer first, for search and AI summaries */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is the Punjab Court Clerk exam?</h2>
              <p className="xp-answer">
                The Punjab Court Clerk exam is the recruitment of <strong>Clerks for the District Courts of Punjab</strong>, conducted by the SSSC under the High Court of Punjab and Haryana. The {YEAR} notice has <strong>1,270 posts</strong>, and selection is through a 100-mark online written exam, a qualifying computer test and a document check.
              </p>
              <p className="xp-p">Merit depends only on the written exam. Most candidates prepare the 70 objective marks and leave the 30 typed English marks to chance. Those 30 marks, and the 33% General Knowledge cut-off that unlocks them, are where ranks are decided.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Punjab Court Clerk {YEAR} at a glance</caption>
                <tbody>
                  <tr><th scope="row">Recruiting body</th><td>SSSC, High Court of Punjab and Haryana, Chandigarh</td></tr>
                  <tr><th scope="row">Notice</th><td>No. 37C/SSSC/PB/2026, dated 3 October 2026</td></tr>
                  <tr><th scope="row">Post</th><td>Clerk, District Courts of Punjab</td></tr>
                  <tr><th scope="row">Vacancies</th><td>1,270</td></tr>
                  <tr><th scope="row">Pay</th><td>Level 5, ₹29,200 a month</td></tr>
                  <tr><th scope="row">Age limit</th><td>18 to 37 years on 1 January 2026 (general)</td></tr>
                  <tr><th scope="row">Qualification</th><td>Graduate, Matric with Punjabi, computer skills</td></tr>
                  <tr><th scope="row">Selection</th><td>CBT, computer test, document check</td></tr>
                  <tr><th scope="row">Official website</th><td><a href="https://sssc.gov.in/">sssc.gov.in</a></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Selection process: stage labels only, so it stays correct every year */}
        <section className="xp-sec xp-navy">
          <div className="wrap">
            <h2 className="sec-h">Punjab Court Clerk selection process {YEAR}</h2>
            <p className="sec-sub">Three stages. Only Stage 1, the written exam, counts towards the merit list; the other two are qualifying.</p>
            <ol className="stages">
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

        {/* 4. CBT pattern */}
        <section className="xp-sec" id="pattern">
          <div className="wrap">
            <h2 className="sec-h">Punjab Court Clerk exam pattern {YEAR}</h2>
            <p className="sec-sub">One 2-hour computer-based paper of {total} marks: 70 objective marks and a 30-mark English part you type on screen.</p>
            <div className="marks-bar" role="img" aria-label="CBT marks: General Knowledge 50, English objective 20, essay 10, letter 5, précis 5, translation 10">
              {CBT.map((m) => (
                <span key={m.name} style={{ flexGrow: m.marks }} className={`mb-${m.cls}`}>
                  <b>{m.marks}</b><i>{m.name.replace(', objective', '')}</i>
                </span>
              ))}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Section</th><th scope="col">Type</th><th scope="col">What you answer</th><th scope="col">Marks</th><th scope="col">On Examstone</th></tr></thead>
                <tbody>
                  {CBT.map((m) => (
                    <tr key={m.name}><td>{m.name}</td><td>{m.kind}</td><td>{m.what}</td><td className="num">{m.marks}</td><td><span className="ok-tag">{m.ex}</span></td></tr>
                  ))}
                  <tr className="tot"><td colSpan={3}>Total, 2 hours</td><td className="num">{total}</td><td /></tr>
                </tbody>
              </table>
            </div>
            <div className="xp-rules">
              <p><b>¼ mark</b><span>deducted for each wrong objective answer</span></p>
              <p><b>33%</b><span>needed in each subject</span></p>
              <p><b>40%</b><span>needed in aggregate</span></p>
              <p><b>33% in GK</b><span>before your English answers are even checked</span></p>
            </div>
          </div>
        </section>

        {/* 5. Syllabus */}
        <section className="xp-sec xp-mist">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">General Knowledge topics to cover</h2>
              <p className="xp-p">The notice names the subject but gives no detailed syllabus. These are the areas to cover for the 50 GK questions:</p>
              <ul className="syl">{GK_TOPICS.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h2 className="sec-h">English composition topics</h2>
              <p className="xp-p">For the 20 objective English questions:</p>
              <ul className="syl">{ENG_TOPICS.map((s) => <li key={s}>{s}</li>)}</ul>
              <p className="xp-p">For the 30 subjective marks: a 150-word essay, a formal letter, a précis, and translating a Punjabi passage into English, all typed.</p>
            </div>
          </div>
        </section>

        {/* 6. Salary, CPT and eligibility */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Vacancies and salary {YEAR}</h2>
              <div className="xp-table-wrap">
                <table className="xp-table xp-wide">
                  <tbody>
                    <tr><th scope="row">Post</th><td>Clerk</td></tr>
                    <tr><th scope="row">Posts in {YEAR}</th><td><b>1,270</b>, across the District and Sessions Courts of Punjab</td></tr>
                    <tr><th scope="row">Pay</th><td>Level 5, ₹29,200 a month for graduates, plus allowances</td></tr>
                    <tr><th scope="row">Reservation</th><td>For residents of Punjab only, as per state rules</td></tr>
                  </tbody>
                </table>
              </div>
              <h2 className="sec-h xp-gap">Computer Proficiency Test</h2>
              <ul className="elig">
                <li><b>Part I</b><span>Spreadsheet test, 10 marks in 10 minutes. You need at least 4.</span></li>
                <li><b>Part II</b><span>English typing at 30 words per minute, checked only if you clear Part I.</span></li>
                <li><b>Marks</b><span>Qualifying only; they do not count in the merit list.</span></li>
              </ul>
              <p className="xp-small">Examstone does not cover the spreadsheet or typing test.</p>
            </div>
            <div>
              <h2 className="sec-h">Eligibility and fees {YEAR}</h2>
              <ul className="elig">
                <li><b>Age</b><span>18 to 37 years on 1 January 2026 for general candidates. SC and BC/OBC of Punjab get 5 years, PwBD 10 years; ex-servicemen and in-service employees have their own limits.</span></li>
                <li><b>Education</b><span>BA, BSc or an equivalent degree from a recognised university.</span></li>
                <li><b>Punjabi</b><span>Matriculation with Punjabi as one of the subjects.</span></li>
                <li><b>Computer</b><span>Proficiency in computer operation, tested in the CPT.</span></li>
                <li><b>Fee</b><span>₹710 for SC, BC/OBC, ex-servicemen and EWS of Punjab; ₹875 for PwBD of Punjab; ₹1,200 for all others. Not refundable.</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Preparation plan */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">How to prepare for the Punjab Court Clerk exam</h2>
            <p className="sec-sub">One paper decides your rank, so every mark counts. A simple plan for the weeks before it:</p>
            <ol className="steps">
              {PLAN_STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ol>
            <div className="xp-cta-line">
              <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
              <Link className="see" href="/#precis">See how a précis is marked</Link>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Punjab Court Clerk {YEAR}: questions answered</h2>
              <p className="sec-sub">Still unsure? Message us on WhatsApp at {SITE.phone}.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <ExamGuides exam="punjab-court-clerk" label="Punjab Court Clerk" />

        <section className="xp-source">
          <div className="wrap">
            <p>
              Last checked on {LAST_CHECKED} against the official <a href={OFFICIAL_NOTICE}>Employment Notice No. 37C/SSSC/PB/2026 dated 3 October 2026</a> on sssc.gov.in.
              Dates and rules can change: always confirm on the official website.
            </p>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>One paper decides your rank. Be ready for every mark of it.</h2>
              <p>Register for free and we will tell you the day the Punjab Court Clerk pass opens.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
