import Link from 'next/link'
import { niceDate } from '@/lib/date'
import { REVIEWER } from '@/lib/updated'

/** The few post fields a card needs. Plain data, so client components can use it. */
export type CardPost = {
  slug: string
  exam: string
  seoTitle: string
  description: string
  updated: string
  minutes: number
}

/** Short court name and colour for each exam, used on cards and in the blog filter. */
export const EXAM_TAG: Record<string, { name: string; tone: string }> = {
  'allahabad-high-court-ro-aro': { name: 'Allahabad HC RO/ARO', tone: 'blue' },
  'delhi-high-court-pa-spa': { name: 'Delhi HC PA/SPA', tone: 'navy' },
  'punjab-court-clerk': { name: 'Punjab Court Clerk', tone: 'saffron' },
  'dsssb-delhi-district-courts': { name: 'DSSSB SPA/PA/JJA', tone: 'violet' },
}

/** Blog post card: exam tag, title, description, author, date, reading time and a Read button. */
export default function PostCard({ post }: { post: CardPost }) {
  const tag = EXAM_TAG[post.exam] ?? { name: 'Exam guide', tone: 'blue' }
  return (
    <Link className={`pcard t-${tag.tone}`} href={`/blog/${post.slug}/`}>
      <span className="pcard-tag">{tag.name}</span>
      <h3>{post.seoTitle}</h3>
      <span className="pcard-desc">{post.description}</span>
      <span className="pcard-by">By {REVIEWER}</span>
      <span className="pcard-meta">
        <span><time dateTime={post.updated}>{niceDate(post.updated)}</time> · {post.minutes} min read</span>
        <span className="pcard-go">Read</span>
      </span>
    </Link>
  )
}

/** Strip a full post down to what a card needs. */
export const toCard = (p: CardPost): CardPost => ({
  slug: p.slug, exam: p.exam, seoTitle: p.seoTitle, description: p.description, updated: p.updated, minutes: p.minutes,
})
