import type { Metadata } from 'next'
import { withSocial } from '@/lib/social'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/site'
import { EXAMS } from '@/lib/exams'
import { getPosts } from '@/lib/blog'
import BlogList from '@/components/BlogList'
import { toCard } from '@/components/PostCard'

export const metadata: Metadata = withSocial({
  title: 'Court Exam Guides and Descriptive Paper Tips',
  description: 'Exam guides, patterns and preparation tips for court and government exams: essay, précis, letter, comprehension and translation.',
  alternates: { canonical: '/blog/' },
}, '/blog/')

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
            <BlogList posts={posts.map(toCard)} />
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

      </main>
      <Footer />
    </>
  )
}
