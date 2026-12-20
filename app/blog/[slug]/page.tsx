import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { withSocial } from '@/lib/social'
import { SITE, appLink } from '@/lib/site'
import { REVIEWER } from '@/lib/updated'
import { getPosts, getPost, examOf, niceDate, related } from '@/lib/blog'
import PostCard from '@/components/PostCard'

export const dynamicParams = false

/** Dark call-to-action box placed inside the article. */
function InlineCta({ kicker, title, text, cta, link }: { kicker: string; title: string; text: string; cta: string; link?: { href: string; label: string } }) {
  return (
    <aside className="post-icta" aria-label="Practise on Examstone">
      <div>
        <p className="post-icta-k">{kicker}</p>
        <p className="post-icta-h">{title}</p>
        <p className="post-icta-p">{text}</p>
      </div>
      <div className="post-icta-a">
        <a className="btn btn-sun" href={appLink('/signup')}>{cta}</a>
        {link && <Link className="post-icta-l" href={link.href}>{link.label}</Link>}
      </div>
    </aside>
  )
}

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const path = `/blog/${post.slug}/`
  const meta = withSocial({ title: post.seoTitle, description: post.description, alternates: { canonical: path } }, path, 'article')
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date, modifiedTime: post.updated } as Metadata['openGraph'] }
}

const PRACTICE_LABEL: Record<string, string> = {
  '/practice/essay-writing/': 'Essay writing practice',
  '/practice/precis-writing/': 'Précis writing practice',
  '/practice/letter-writing/': 'Letter writing practice',
  '/practice/comprehension/': 'Comprehension practice',
  '/practice/hindi-english-translation/': 'Translation practice',
  '/practice/mock-tests/': 'Mock tests',
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const url = `${SITE.url}/blog/${post.slug}/`
  const exam = examOf(post.exam)
  const more = related(post)
  // Split the body after its second H2 section for the first in-article CTA.
  const parts = post.html.split(/(?=<h2[ >])/)
  const cut = Math.min(parts[0].startsWith('<h2') ? 2 : 3, parts.length)
  const bodyTop = parts.slice(0, cut).join('')
  const bodyRest = parts.slice(cut).join('')
  const skillWord = post.skill.split(',')[0].trim().toLowerCase() === 'essay' && post.skill.includes(',') ? 'answers' : post.skill.split(',')[0].trim().toLowerCase()
  const team = { '@type': 'Organization', name: REVIEWER, url: `${SITE.url}/about/`, parentOrganization: { '@id': `${SITE.url}/#org` } }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        abstract: post.summary,
        url,
        mainEntityOfPage: url,
        datePublished: post.date,
        dateModified: post.updated,
        inLanguage: 'en-IN',
        wordCount: post.words,
        author: team,
        reviewedBy: team,
        publisher: { '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/icon-512.png` } },
        image: `${SITE.url}/og.png`,
        articleSection: post.skill,
        ...(exam ? { about: { '@type': 'Thing', name: `${exam.label} examination` } } : {}),
        isPartOf: { '@type': 'Blog', name: `${SITE.name} blog`, url: `${SITE.url}/blog/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...(post.faqs.length
        ? [{ '@type': 'FAQPage', mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
        : []),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="lg post-main">
        <section className="pg-band post-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog/">Blog</Link><span aria-hidden="true">/</span><span>{post.skill}</span>
            </nav>
            <p className="post-tags">
              {exam && <Link href={`/exams/${exam.slug}/`}>{exam.label}</Link>}
              <span>{post.skill}</span>
            </p>
            <h1>{post.title}</h1>
            <p className="post-byline">
              By the {REVIEWER} · Updated <time dateTime={post.updated}>{niceDate(post.updated)}</time> · {post.minutes} min read
            </p>
          </div>
        </section>

        <div className="wrap post-grid">
          <article className="post">
            <p className="post-summary"><b>In short:</b> {post.summary}</p>
            {/* The body is split after its second section so a call to action can sit inside the article. */}
            <div className="post-body" dangerouslySetInnerHTML={{ __html: bodyTop }} />
            <InlineCta
              kicker="Free to start"
              title={`Write your ${skillWord} and get it marked in a minute`}
              text={`Examstone marks your answer on the ${exam ? exam.label : 'exam'} scheme and shows exactly what to fix.`}
              cta="Try it free"
            />
            <div className="post-body" dangerouslySetInnerHTML={{ __html: bodyRest }} />
            <InlineCta
              kicker={exam ? `${exam.label} ${new Date().getFullYear()}` : 'Practise with feedback'}
              title="Reading is the first step. Practice decides your marks."
              text="Write full answers under exam time, get them marked on the official scheme, and track how you improve."
              cta="Register for free"
              link={exam ? { href: `/exams/${exam.slug}/`, label: `${exam.label} exam guide` } : undefined}
            />

            {post.faqs.length > 0 && (
              <section className="post-faq" aria-labelledby="faq">
                <h2 id="faq">Questions students ask</h2>
                <div className="qa">
                  {post.faqs.map((f, i) => (<details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>))}
                </div>
              </section>
            )}

            <p className="post-source">
              Written and checked by the {REVIEWER}
              {post.source ? <> against the official <a href={post.source.url} target="_blank" rel="noopener">{post.source.label}</a></> : null}.
              {' '}Published {niceDate(post.date)}{post.updated !== post.date ? `, updated ${niceDate(post.updated)}` : ''}. Rules can change: always confirm on the official website.
            </p>
          </article>

          <aside className="post-side" aria-label="On this page">
            {post.toc.length > 2 && (
              <nav className="post-toc">
                <p>On this page</p>
                <ol>{post.toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
              </nav>
            )}
            <div className="post-cta">
              <p className="post-cta-k">Practise it on Examstone</p>
              <p className="post-cta-h">{post.practice ? PRACTICE_LABEL[post.practice] || 'Practice with AI marking' : 'Practice with AI marking'}</p>
              <p className="post-cta-p">Write your answer, get it marked on the exam&apos;s scheme in about a minute, and see what to fix.</p>
              <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
              {post.practice && <Link className="post-cta-l" href={post.practice}>How the marking works</Link>}
              {exam && <Link className="post-cta-l" href={`/exams/${exam.slug}/`}>{exam.label} exam guide</Link>}
            </div>
          </aside>
        </div>

        {more.length > 0 && (
          <section className="xp-sec xp-mist">
            <div className="wrap">
              <h2 className="sec-h">Read next</h2>
              <ul className="pc-list">
                {more.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
              </ul>
            </div>
          </section>
        )}

        <section className="final">
          <div className="wrap">
            <div>
              <h2>Reading helps. Writing and getting marked helps more.</h2>
              <p>Registration is free. Write your first answer today.</p>
            </div>
            <a className="btn btn-sun" href={appLink('/signup')}>Register for free</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
