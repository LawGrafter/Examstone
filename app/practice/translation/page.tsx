import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import ExamsCovered from '@/components/ExamsCovered'
import DoDont from '@/components/DoDont'
import { withSocial } from '@/lib/social'
import { SITE, appLink } from '@/lib/site'
import { UPDATED, REVIEWER, shortDate } from '@/lib/updated'

/*
 * Practice page: Hindi ⇄ English translation. Every feature here exists in the Examstone app
 * (two directions, topics and passages, Speak Hindi voice typing, wrong-keyboard warning, word counter,
 * timer, AI evaluation with three criteria, red-marked mistakes, side-by-side correct translation,
 * tough legal words glossary, analytics per direction).
 * The criteria and marks (10/8/7 = 25 and 4/3/3 = 10) match lib/exam-marking-schemes.ts.
 * Keep exam names out of the page text; they are listed only in <ExamsCovered />.
 */

const PATH = '/practice/translation/'
const URL = `${SITE.url}${PATH}`
const PRICE = 149

export const metadata: Metadata = withSocial({
  title: 'Hindi to English and English to Hindi Translation Practice',
  description:
    'Practise legal and official translation both ways. AI marks meaning, grammar and legal terms, marks every wrong word in red and shows the correct translation. Tough legal words glossary included. ₹149 a month.',
  alternates: { canonical: PATH },
}, PATH)

const CRITERIA = [
  { k: 'Accuracy of meaning', wants: 'Every sentence says exactly what the original says, with nothing missed, added or changed.', a: 10, b: 4, cls: 'a' },
  { k: 'Grammar and sentences', wants: 'Correct tense, word order and natural, complete sentences.', a: 8, b: 3, cls: 'b' },
  { k: 'Legal words and tone', wants: 'Standard legal and official terms, and a formal tone throughout.', a: 7, b: 3, cls: 'c' },
]

const STEPS = [
  ['Choose a direction', 'Hindi to English, or English to Hindi.'],
  ['Pick a topic and passage', 'Passages are grouped by topic, from court matters to general subjects.'],
  ['Type or speak', 'Write against the timer. For Hindi, type or use Speak Hindi.'],
  ['See every mistake', 'Your marks, red-marked words and the correct translation in about a minute.'],
] as const

const WRITING = [
  { t: 'Both directions', d: 'Hindi to English and English to Hindi, each with its own passages and progress.', i: 'M4 7h13l-3-3M20 17H7l3 3' },
  { t: 'Topic-wise passages', d: 'Passages grouped by topic, written like the ones in the exam.', i: 'M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3v11a2 2 0 0 1 2-2h4z' },
  { t: 'Speak Hindi', d: 'Speak your translation and it turns into Hindi text. No Hindi keyboard needed.', i: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3' },
  { t: 'Wrong-keyboard warning', d: 'If you start typing in the wrong language, you are told at once and shown how to switch.', i: 'M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z' },
  { t: 'Word counter', d: 'Keep track of length, or hide the counter to practise without it.', i: 'M4 7V5h16v2M9 19h6M12 5v14' },
  { t: 'Exam timer', d: 'A countdown that submits your translation when time ends.', i: 'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' },
]

const RESULT = [
  { t: 'Your score, part by part', d: 'Marks for meaning, grammar and legal words, on your exam’s scheme.' },
  { t: 'Mistakes in red', d: 'Every wrong word is marked. Tap it to see the correct wording.' },
  { t: 'Yours vs the correct one', d: 'Your translation and the correct translation side by side.' },
  { t: 'Examiner cards', d: 'For each criterion: what is checked, how you did, and how to improve.' },
  { t: 'Legal term check', d: 'Casual words where a standard legal term was needed are flagged.' },
  { t: 'Time taken', d: 'See how long the passage took you against the timer.' },
  { t: 'Progress for each direction', d: 'Accuracy, grammar and vocabulary scores tracked over time.' },
  { t: 'Attempt history', d: 'Every attempt saved, with your best and average score.' },
]

const WORDS: [string, string][] = [
  ['Accused', 'अभियुक्त'],
  ['Bail', 'जमानत'],
  ['Complainant', 'परिवादी'],
  ['Witness', 'साक्षी'],
  ['Judgment', 'निर्णय'],
  ['Petitioner', 'याचिकाकर्ता'],
  ['Affidavit', 'शपथपत्र'],
  ['Evidence', 'साक्ष्य'],
]

const DOS = [
  { t: 'Translate sentence by sentence', d: 'Finish one sentence fully before you start the next.' },
  { t: 'Keep the same tense', d: 'Past stays past, present stays present.' },
  { t: 'Use standard legal terms', d: 'अभियुक्त, not आरोपी. जमानत, not बेल.' },
  { t: 'Check names, dates and sections', d: 'Numbers and who did what to whom must match exactly.' },
  { t: 'Read your version once more', d: 'Fix verb agreement and missing words before you submit.' },
]

const DONTS = [
  { t: 'Translate word for word', d: 'Carry the meaning in natural sentences, not a word list.' },
  { t: 'Use casual everyday words', d: 'Words like कोर्ट or बेल cost legal-word marks.' },
  { t: 'Drop or add meaning', d: 'Leaving out a clause or adding your own costs accuracy marks.' },
  { t: 'Change who did what', d: 'Swapping the subject and object changes the whole sentence.' },
  { t: 'Leave sentences half done', d: 'An incomplete sentence loses both meaning and grammar marks.' },
]

const FAQS: [string, string][] = [
  ['Which translation directions can I practise?', 'Both: Hindi to English and English to Hindi. Each direction has its own passages and its own progress tracking.'],
  ['How is my translation marked on Examstone?', 'AI marks it on three criteria: accuracy of meaning, grammar and sentences, and legal words and tone. You can mark out of 25 or out of 10, to match your exam. Every mistake is marked in red with the correct wording.'],
  ['I do not have a Hindi keyboard. Can I still practise?', 'Yes. Use Speak Hindi to say your translation, and it is turned into Hindi text. You can also switch to a Hindi keyboard on your phone or computer.'],
  ['Do I see the correct translation?', 'Yes. After you submit, your translation and the correct translation are shown side by side, with the differences underlined.'],
  ['What are tough words?', 'A searchable glossary of legal terms in English and Hindi, with their meaning, such as accused – अभियुक्त and bail – जमानत.'],
  ['How long does it take to get my marks?', 'Usually about a minute after you submit.'],
  ['How much does translation practice cost?', `Translation is available on its own for ₹${PRICE} a month. It is also included in the exam passes that have a translation paper. Registration is free.`],
  ['Is the AI marking the same as the real exam?', 'No. It is a practice guide built on the exam’s marking pattern, to show you what to improve. It is not an official result.'],
]

export default function TranslationPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE.url}/practice/mock-tests/` },
          { '@type': 'ListItem', position: 3, name: 'Translation', item: URL },
        ],
      },
      { '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: 'Hindi and English translation practice', dateModified: UPDATED[PATH], publisher: { '@id': `${SITE.url}/#org` } },
      { '@type': 'HowTo', name: 'How translation practice works on Examstone', step: STEPS.map(([n, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: d })) },
      {
        '@type': 'Product',
        name: 'Examstone translation practice',
        description: 'AI-marked Hindi to English and English to Hindi translation practice for court and government exams.',
        brand: { '@type': 'Brand', name: SITE.name },
        image: `${SITE.url}/og.png`,
        offers: { '@type': 'Offer', price: PRICE, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: URL },
      },
      {
        '@type': 'DefinedTermSet',
        name: 'Legal words in English and Hindi',
        hasDefinedTerm: WORDS.map(([en, hi]) => ({ '@type': 'DefinedTerm', name: en, alternateName: hi })),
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
                <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Practice</span><span aria-hidden="true">/</span><span>Translation</span>
              </nav>
              <h1>Translation practice that catches every casual word</h1>
              <p className="xp-lede">Translate legal and official passages from Hindi to English or English to Hindi. AI marks meaning, grammar and legal terms in about a minute, marks every wrong word in red and shows the correct translation.</p>
              <div className="xp-status">
                <span className="st done">Both directions</span>
                <span className="st next">₹{PRICE} a month</span>
              </div>
              <p className="xp-byline">Reviewed by the {REVIEWER} · Updated <time dateTime={UPDATED[PATH]}>{shortDate(UPDATED[PATH])}</time></p>
              <div className="xp-ctas">
                <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
                <a className="btn btn-line" href="#words">See the legal words</a>
              </div>
              <dl className="xp-kpis">
                <div><dt>Directions</dt><dd>2</dd></div>
                <div><dt>Criteria marked</dt><dd>3</dd></div>
                <div><dt>Marked in</dt><dd>~1 min</dd></div>
                <div><dt>Per month</dt><dd>₹{PRICE}</dd></div>
              </dl>
            </div>

            <aside className="tr-card" aria-label="Example of a marked English to Hindi translation">
              <div className="tr-top">
                <span className="tr-dir">English <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg> Hindi</span>
                <span className="tr-mic"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3" /></svg>Speak Hindi</span>
              </div>
              <p className="tr-src">The accused was granted bail by the court, and the complainant was asked to appear as a witness.</p>
              <p className="tr-yours" lang="hi">
                न्यायालय द्वारा अभियुक्त को <span className="tr-err">बेल<em>जमानत</em></span> प्रदान की गई तथा परिवादी को <span className="tr-err">गवाह<em>साक्षी</em></span> के रूप में उपस्थित होने को कहा गया।
              </p>
              <span className="tr-note">Use the legal term</span>
              <ul className="es-crit tr-crit">
                <li><span>Meaning</span><b>10/10</b></li>
                <li><span>Grammar</span><b>7/8</b></li>
                <li><span>Legal words</span><b>4/7</b></li>
              </ul>
              <span className="es-score">21/25</span>
            </aside>
          </div>
        </section>

        {/* 2. Answer box */}
        <section className="xp-sec">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">What is Examstone translation practice?</h2>
              <p className="xp-answer">
                Examstone translation practice gives you <strong>legal and official passages</strong> to translate <strong>Hindi to English or English to Hindi</strong>. AI marks <strong>meaning, grammar and legal terms</strong>, marks every wrong word in red, and shows the <strong>correct translation</strong> beside yours.
              </p>
              <p className="xp-p">Most translation marks are lost to casual words where a legal term was needed, a changed tense, or a clause left out. Each of these is checked on its own, so you know exactly what to fix.</p>
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table">
                <caption>Translation practice at a glance</caption>
                <tbody>
                  <tr><th scope="row">Directions</th><td>Hindi to English, English to Hindi</td></tr>
                  <tr><th scope="row">Passages</th><td>Topic-wise, legal and official</td></tr>
                  <tr><th scope="row">Marking</th><td>3 criteria, out of 25 or 10</td></tr>
                  <tr><th scope="row">Hindi typing</th><td>Hindi keyboard or Speak Hindi</td></tr>
                  <tr><th scope="row">You get</th><td>Red-marked mistakes and the correct translation</td></tr>
                  <tr><th scope="row">Extra</th><td>Tough legal words glossary</td></tr>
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
                <span className="ep-tag">Translation pass</span>
                <h2>Translate like a court clerk for ₹{PRICE} a month.</h2>
                <p>Buy translation on its own if that is the part you want to fix. It is also included in the exam passes that have a translation paper.</p>
                <ul className="ep-inc">
                  <li>Both directions, all topics</li>
                  <li>AI marking on three criteria</li>
                  <li>Correct translation for every passage</li>
                  <li>Tough legal words glossary</li>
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
            <p className="sec-sub">From passage to correct translation in four steps.</p>
            <ol className="lw-blocks pw-how">
              {STEPS.map(([n, d]) => <li key={n}><b>{n}</b><span>{d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 5. Marking */}
        <section className="xp-sec" id="marking">
          <div className="wrap">
            <h2 className="sec-h">How your translation is marked</h2>
            <p className="sec-sub">Three criteria. Choose the scheme that matches the translation marks in your exam.</p>
            <div className="marks-bar" role="img" aria-label="Translation marks on the 25-mark scheme: meaning 10, grammar 8, legal words 7">
              {CRITERIA.map((c) => <span key={c.k} style={{ flexGrow: c.a }} className={`mb-${c.cls}`}><b>{c.a}</b><i>{c.k}</i></span>)}
            </div>
            <div className="xp-table-wrap">
              <table className="xp-table xp-wide">
                <thead><tr><th scope="col">Criterion</th><th scope="col">What the examiner wants</th><th scope="col">25-mark scheme</th><th scope="col">10-mark scheme</th></tr></thead>
                <tbody>
                  {CRITERIA.map((c) => <tr key={c.k}><td><b>{c.k}</b></td><td>{c.wants}</td><td className="num">{c.a}</td><td className="num">{c.b}</td></tr>)}
                  <tr className="tot"><td colSpan={2}>Total</td><td className="num">25</td><td className="num">10</td></tr>
                </tbody>
              </table>
            </div>
            <p className="xp-small">This is a practice rubric based on the exam pattern, not the official answer key.</p>
          </div>
        </section>

        {/* 6. While you write */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">While you translate</h2>
            <p className="sec-sub">Made for Hindi typing, so the language is never the hurdle.</p>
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
            <p className="sec-sub">Every translation comes back with the reasons for each mark, not just a total.</p>
            <ol className="mt-after">
              {RESULT.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
            </ol>
          </div>
        </section>

        {/* 8. Tough words */}
        <section className="xp-sec xp-navy" id="words">
          <div className="wrap tw-in">
            <div>
              <h2 className="sec-h">Tough legal words, in one place</h2>
              <p className="sec-sub">A searchable glossary of legal terms in English and Hindi, with their meaning, included with translation practice. A few you will meet often:</p>
              <a className="btn btn-sun" href={appLink('/signup')}>Register to see all words</a>
            </div>
            <ul className="tw-list">
              {WORDS.map(([en, hi]) => <li key={en}><span>{en}</span><b lang="hi">{hi}</b></li>)}
            </ul>
          </div>
        </section>

        {/* 9. Do / don't */}
        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Translation dos and don’ts</h2>
            <p className="sec-sub">The habits that keep the meaning and earn the legal-word marks.</p>
            <DoDont
              dos={DOS}
              donts={DONTS}
              swap={{
                label: 'The same sentence, two ways',
                bad: 'कोर्ट ने आरोपी को बेल दे दी।',
                good: 'न्यायालय द्वारा अभियुक्त को जमानत प्रदान की गई।',
              }}
            />
          </div>
        </section>

        <ExamsCovered practice="Translation practice" />

        <Reviews focus="Translation" title="What students say about translation practice" />

        {/* 10. FAQ */}
        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">Translation practice: questions answered</h2>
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
              <h2>Translate your first passage today. See every wrong word marked.</h2>
              <p>Registration is free. Translation for ₹{PRICE} a month, no auto-renewal.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
