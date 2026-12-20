import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/site'
import { EXAMS } from '@/lib/exams'
import { getPosts } from '@/lib/blog'
import PostCard from '@/components/PostCard'

export const metadata: Metadata = withSocial({
  title: 'Court Exam Guides and Descriptive Paper Tips',
  description: 'Exam guides, patterns and preparation tips for court and government exams: essay, précis, letter, comprehension and translation.',
  alternates: { canonical: '/blog/' },
}, '/blog/')

/** Topics planned for the blog. Replace with real posts as they are published. */
const UPCOMING = [
  ['Translation', '50 legal terms every Hindi–English translation paper uses'],
  ['Comprehension', 'Finding the answer line in a passage in under a minute'],
  ['Mock tests', 'Using the TCS iON palette to save time on exam day'],
  ['Essay', 'Allahabad High Court RO/ARO essay: 10 model answers with marks'],
  ['Hindi', 'हिंदी माध्यम के छात्रों के लिए वर्णनात्मक पेपर की तैयारी'],
] as const

export default function Blog() {
  const guides = EXAMS.filter((e) => e.status === 'live')
  const posts = getPosts()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog/` },
      ] },
      { '@type': 'CollectionPage', name: 'Examstone blog', url: `${SITE.url}/blog/`,
        hasPart: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}/`, datePublished: p.date, dateModified: p.updated })) },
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
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Blog</span>
            </nav>
            <h1>Guides for the paper that decides the merit list.</h1>
            <p className="pg-lede">Exam patterns checked against official notifications, and practical tips for essay, précis, letter, comprehension and translation.</p>
          </div>
        </section>

        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">Latest guides</h2>
            <p className="sec-sub">Section-by-section guides for the descriptive paper, with solved samples, checked against each official notification.</p>
            <ul className="pc-list">
              {posts.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
            </ul>
          </div>
        </section>

        <section className="xp-sec xp-mist">
          <div className="wrap">
            <h2 className="sec-h">Full exam guides</h2>
            <p className="sec-sub">Pattern, stages, syllabus, vacancies and eligibility for each exam, with the date we last checked the notification.</p>
            <ul className="bl-grid">
              {guides.map((e) => (
                <li key={e.slug}>
                  <Link className="bl-card" href={`/exams/${e.slug}/`}>
                    <span className="bl-k">Exam guide</span>
                    <h3>{e.label} 2026: exam pattern and preparation</h3>
                    <p>{e.court}. {e.title}.</p>
                    <span className="pc-tags">{e.includes.map((t) => <i key={t}>{t}</i>)}</span>
                    <span className="pc-go">Read the guide</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="xp-sec">
          <div className="wrap">
            <h2 className="sec-h">Coming up on the blog</h2>
            <p className="sec-sub">Articles we are writing now. Want one sooner? Tell us on WhatsApp at {SITE.phone}.</p>
            <ul className="bl-up">
              {UPCOMING.map(([k, t]) => (
                <li key={t}><span className="rv-part">{k}</span><b>{t}</b><em>Coming soon</em></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
