import Link from 'next/link'
import { getPosts, niceDate } from '@/lib/blog'

/** Blog guides for one exam, shown on that exam's page. Renders nothing if there are none. */
export default function ExamGuides({ exam, label }: { exam: string; label: string }) {
  const posts = getPosts().filter((p) => p.exam === exam)
  if (!posts.length) return null
  return (
    <section className="xp-sec">
      <div className="wrap">
        <h2 className="sec-h">{label} guides</h2>
        <p className="sec-sub">Section-by-section guides with solved samples, checked against the official notification.</p>
        <ul className="bl-grid">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link className="bl-card" href={`/blog/${p.slug}/`}>
                <span className="bl-k">{p.skill} · {p.minutes} min read</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="bl-date">Updated {niceDate(p.updated)}</span>
                <span className="pc-go">Read the guide</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
