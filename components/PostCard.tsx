import Link from 'next/link'
import { type Post, niceDate } from '@/lib/blog'

/** Short court name and colour for each exam, shown on the card cover. */
const EXAM_TAG: Record<string, { name: string; tone: string }> = {
  'allahabad-high-court-ro-aro': { name: 'Allahabad HC · RO/ARO', tone: 'blue' },
  'delhi-high-court-pa-spa': { name: 'Delhi HC · PA/SPA', tone: 'navy' },
  'punjab-court-clerk': { name: 'Punjab Courts · Clerk', tone: 'saffron' },
  'dsssb-delhi-district-courts': { name: 'DSSSB · SPA/PA/JJA', tone: 'violet' },
}

/** A blog post card: a ruled answer-sheet "cover" with the skill handwritten, then the title. */
export default function PostCard({ post }: { post: Post }) {
  const tag = EXAM_TAG[post.exam] ?? { name: 'Exam guide', tone: 'blue' }
  return (
    <Link className={`pcard t-${tag.tone}`} href={`/blog/${post.slug}/`}>
      <span className="pcard-cover" aria-hidden="true">
        <span className="pcard-exam">{tag.name}</span>
        <span className="pcard-word">{post.cover}</span>
        {post.marks && <span className="pcard-marks">{post.marks}</span>}
      </span>
      <span className="pcard-body">
        <span className="pcard-exam-sr">{tag.name}</span>
        <h3>{post.seoTitle}</h3>
        <span className="pcard-desc">{post.description}</span>
        <span className="pcard-meta">
          <span>{niceDate(post.updated)} · {post.minutes} min read</span>
          <span className="pcard-go">Read</span>
        </span>
      </span>
    </Link>
  )
}
