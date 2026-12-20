import { getPosts } from '@/lib/blog'
import PostCard from '@/components/PostCard'

/** Blog guides for one exam, shown on that exam's page. Renders nothing if there are none. */
export default function ExamGuides({ exam, label }: { exam: string; label: string }) {
  const posts = getPosts().filter((p) => p.exam === exam)
  if (!posts.length) return null
  return (
    <section className="xp-sec">
      <div className="wrap">
        <h2 className="sec-h">{label} guides</h2>
        <p className="sec-sub">Section-by-section guides with solved samples, checked against the official notification.</p>
        <ul className="pc-list">
          {posts.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
        </ul>
      </div>
    </section>
  )
}
