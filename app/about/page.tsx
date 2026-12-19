import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Reviews from '@/components/Reviews'
import { SITE, SOCIAL, appLink } from '@/lib/site'
import { EXAMS } from '@/lib/exams'

const URL = `${SITE.url}/about/`

export const metadata: Metadata = withSocial({
  title: { absolute: 'About Examstone: Mock Tests and AI Answer Marking' },
  description:
    'Examstone is an online practice platform for court exams: real-interface mock tests and AI marking of essay, précis, letter and translation.',
  alternates: { canonical: '/about/' },
}, '/about/')

const STEPS = [
  ['Choose your exam', 'Every paper follows the pattern and marking scheme of the exam you pick.'],
  ['Write or attempt', 'Sit a timed mock test, or type an essay, précis, letter or translation in English or Hindi.'],
  ['Get marked, then fix', 'Marks and line-by-line notes arrive in about a minute. Fix one thing and write again.'],
] as const

type Practice = { id: string; icon: string; title: string; text: string; marks: string[]; note: string; tone: string }

const PRACTICE: Practice[] = [
  { id: 'mock', icon: 'M4 5h16v14H4zM4 9h16M9 9v10', title: 'Mock tests', text: 'Full-length objective tests in the TCS iON interface, with the question palette, five answer statuses and section tabs, in Hindi and English.', marks: ['Score', 'Accuracy', 'Time per section'], note: 'Attempted 182 of 200', tone: 'navy' },
  { id: 'essay', icon: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4', title: 'Essay writing', text: 'Exam-style topics on law, governance and society, marked out of the essay marks of your exam with notes beside each paragraph.', marks: ['Content', 'Structure', 'Language', 'Relevance'], note: 'Strong close, +1', tone: 'blue' },
  { id: 'precis', icon: 'M5 6h14M5 10h14M5 14h8M5 18h5', title: 'Précis writing', text: 'Cut a passage to a third of its length. A live word meter keeps you in the limit and every line copied from the passage is flagged.', marks: ['Length', 'Meaning', 'Copied lines', 'Title'], note: '38 of 40 words', tone: 'saffron' },
  { id: 'letter', icon: 'M3 6h18v12H3zM3 7l9 6 9-6', title: 'Letter writing', text: 'Official, formal and demi-official letters with the right parts in the right order: reference, subject, body and closing.', marks: ['Format', 'Tone', 'Content', 'Language'], note: 'Subject line ✓', tone: 'green' },
  { id: 'comp', icon: 'M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-6a3 3 0 0 0-3 3', title: 'Comprehension', text: 'Timed passages with questions. After each answer you see the exact line in the passage that proves it.', marks: ['Accuracy', 'Evidence', 'Time'], note: 'Proof is in line 4', tone: 'blue' },
  { id: 'trans', icon: 'M4 5h8M8 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M13 21l4-10 4 10M14.5 17h5', title: 'Translation', text: 'Legal and official passages from Hindi to English and English to Hindi, checked for meaning, standard legal terms and grammar.', marks: ['Meaning', 'Legal terms', 'Grammar'], note: 'स्थगन आदेश = stay order', tone: 'saffron' },
]

const PRINCIPLES = [
  ['Built from the notification', 'Every exam page and paper is checked against the official notification, and we say when we last checked.'],
  ['Honest about what AI can do', 'Our marks are a practice guide, not an official result. We tell you that plainly.'],
  ['Fair prices, no traps', 'One-time passes with no auto-renewal, and a 24-hour refund if a pass is not right for you.'],
  ['Hindi and English, equally', 'Many aspirants think in Hindi and write in English. The platform is built for both.'],
] as const

const FAQS: [string, string][] = [
  ['What is Examstone?', 'Examstone is an online practice platform for court and government recruitment exams. It offers full-length mock tests in the TCS iON interface and AI evaluation of descriptive answers: essay, précis, letter, comprehension and Hindi–English translation.'],
  ['Who runs Examstone?', `Examstone is a brand of ${SITE.legalName}, a proprietorship in India (GSTIN ${SITE.gstin}). Every purchase is invoiced by ${SITE.legalName}.`],
  ['Is Examstone connected to any High Court?', 'No. Examstone is independent and is not affiliated with any High Court, recruitment board or exam conducting body. Exam names are used only to describe what our practice covers.'],
  ['Which exams does Examstone cover?', `Right now: ${EXAMS.map((e) => e.label + (e.status === 'soon' ? ' (coming soon)' : '')).join(', ')}. We add exams after checking each official notification.`],
  ['How does the AI evaluate my answer?', 'It reads your answer against the marking scheme of your exam, criterion by criterion, and explains every mark it gives or cuts, usually within about a minute. It is a strict practice examiner, not an official result.'],
  ['Can I practise in Hindi?', 'Yes. Mock test questions are available in Hindi and English, you can write answers in the language your exam allows, and translation is practised in both directions.'],
  ['Does Examstone teach shorthand or typing?', 'No. Examstone covers mock tests and descriptive writing. Shorthand and typing tests need separate practice.'],
  ['How much does it cost?', 'Registration is free. Exam passes start at ₹299 for one month, with no auto-renewal, and you can ask for a refund within 24 hours of paying.'],
]

export default function About() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'About us', item: URL },
        ],
      },
      {
        '@type': 'AboutPage',
        url: URL,
        name: 'About Examstone',
        about: {
          '@type': 'Organization',
          name: SITE.name,
          legalName: SITE.legalName, sameAs: SOCIAL.map((x) => x.url),
          url: SITE.url,
          logo: `${SITE.url}/icon.svg`,
          email: SITE.email,
          telephone: `+${SITE.phoneRaw}`,
          taxID: SITE.gstin,
          areaServed: 'IN',
          description: 'Mock tests and AI evaluation of descriptive answers for court and government recruitment exams.',
        },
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
      <main className="lg">
        <section className="pg-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>About us</span>
            </nav>
            <h1>Practice that is marked the way the exam is.</h1>
            <p className="pg-lede">Examstone is an online practice platform for court and government exams: TCS iON style mock tests for the objective paper and AI evaluation for the descriptive paper, the part that decides the merit list and is the hardest to practise alone.</p>
          </div>
        </section>

        <section className="ab-story">
          <div className="wrap xp-two">
            <div>
              <h2 className="sec-h">Why we built Examstone</h2>
              <p className="xp-p">Objective mock tests are everywhere. Descriptive paper practice is not. An essay, a précis or a translation needs someone to read it, mark it and say what went wrong, and most aspirants have no one to do that, or wait days for a coaching teacher to check a single answer.</p>
              <p className="xp-p">So we built an examiner that reads every answer against the marking scheme of your exam and returns marks and feedback in about a minute. You can write, fix and write again in the same evening, as many times as the paper needs.</p>
            </div>
            <ol className="ab-steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}><span className="ab-n">{i + 1}</span><b>{t}</b><span>{d}</span></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Everything you can practise on Examstone</h2>
            <p className="sec-sub">One objective paper, five kinds of written answer. Each is marked on the criteria examiners use.</p>
            <ul className="pc-grid">
              {PRACTICE.map((p) => (
                <li key={p.id} className={`pc pc-${p.tone}`}>
                  <a href={appLink('/signup')} className="pc-link">
                    <span className="pc-ic" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={p.icon} /></svg>
                    </span>
                    <span className="pc-note" aria-hidden="true">{p.note}</span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <span className="pc-ml">Marked on</span>
                    <span className="pc-tags">{p.marks.map((m) => <i key={m}>{m}</i>)}</span>
                    <span className="pc-go">Try it in the app</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">What we stand by</h2>
            <ul className="ab-prin">
              {PRINCIPLES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ul>
          </div>
        </section>

        <Reviews title="What students say about practising on Examstone" />

        <section className="xp-sec">
          <div className="wrap faq-grid">
            <div>
              <h2 className="sec-h">About Examstone: questions answered</h2>
              <p className="sec-sub">Anything else, message us on WhatsApp at {SITE.phone} or see the <Link href="/contact/">contact page</Link>.</p>
            </div>
            <div className="qa">
              {FAQS.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div>
              <h2>Write your first answer today.</h2>
              <p>Registration is free. See your marks in about a minute.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
