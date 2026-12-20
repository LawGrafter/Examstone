import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'
import { EXAMS } from '@/lib/exams'

/**
 * Blog posts live in content/blog/<slug>.md as Markdown with a YAML header (front matter).
 * Add a post by adding a file: the blog list, the post page, the sitemap and llms.txt pick it up
 * on the next build. See content/blog/README.md for the fields.
 */

const DIR = path.join(process.cwd(), 'content', 'blog')

export type Faq = { q: string; a: string }
export type Post = {
  slug: string
  /** Shown as the page heading (H1) */
  title: string
  /** Browser/Google title before " | Examstone" (keep under 49 characters). Defaults to title. */
  seoTitle: string
  /** Meta description, 155 characters at most */
  description: string
  /** One or two sentences shown at the top of the post and in AI answers */
  summary: string
  /** ISO dates */
  date: string
  updated: string
  /** Exam slug from lib/exams.ts, or 'general' */
  exam: string
  /** Skill shown as a tag, e.g. Essay, Précis, Letter */
  skill: string
  /** Marks this section carries, shown on the card, e.g. "30 marks" */
  marks?: string
  /** One or two words written large on the card. Defaults to the skill. */
  cover: string
  /** Practice page to promote, e.g. /practice/essay-writing/ */
  practice?: string
  faqs: Faq[]
  /** Official notice link used to check the facts */
  source?: { label: string; url: string }
  html: string
  toc: { id: string; text: string }[]
  minutes: number
  words: number
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9\u0900-\u097F]+/g, '-').replace(/^-+|-+$/g, '')

function render(md: string) {
  const toc: { id: string; text: string }[] = []
  const renderer = new marked.Renderer()
  renderer.heading = ({ tokens, depth }) => {
    const text = marked.Parser.parseInline(tokens)
    const id = slugify(text)
    if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, '') })
    return `<h${depth} id="${id}">${text}</h${depth}>\n`
  }
  // Tables scroll sideways on phones instead of breaking the page.
  renderer.table = function (token) {
    return `<div class="post-table">${marked.Renderer.prototype.table.call(this, token)}</div>\n`
  }
  // External links open safely in a new tab; internal links stay in the site.
  renderer.link = ({ href, title, tokens }) => {
    const text = marked.Parser.parseInline(tokens)
    const ext = /^https?:\/\//.test(href) && !href.startsWith('https://examstone.com')
    return `<a href="${href}"${title ? ` title="${title}"` : ''}${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`
  }
  const html = marked.parse(md, { renderer, gfm: true, async: false }) as string
  return { html, toc }
}

function load(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8')
  const { data, content } = matter(raw)
  const slug = file.replace(/\.md$/, '')
  const { html, toc } = render(content)
  const words = content.split(/\s+/).filter(Boolean).length
  const iso = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d))
  return {
    slug,
    title: String(data.title),
    seoTitle: String(data.seoTitle || data.title),
    description: String(data.description),
    summary: String(data.summary || data.description),
    date: iso(data.date),
    updated: iso(data.updated || data.date),
    exam: String(data.exam || 'general'),
    skill: String(data.skill || 'Guide'),
    marks: data.marks ? String(data.marks) : undefined,
    cover: String(data.cover || data.skill || 'Guide'),
    practice: data.practice ? String(data.practice) : undefined,
    faqs: Array.isArray(data.faqs) ? data.faqs.map((f: Faq) => ({ q: String(f.q), a: String(f.a) })) : [],
    source: data.source && data.source.url ? { label: String(data.source.label), url: String(data.source.url) } : undefined,
    html,
    toc,
    words,
    minutes: Math.max(1, Math.round(words / 200)),
  }
}

let cache: Post[] | null = null
/** All posts, newest first. Files starting with "_" are drafts and are skipped. */
export function getPosts(): Post[] {
  if (cache) return cache
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md') : []
  cache = files.map(load).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)))
  return cache
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug)

export const examOf = (slug: string) => EXAMS.find((e) => e.slug === slug)

/** "19 Dec 2026" */
export function niceDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`
}

/** Other posts for the same exam first, then the newest others. */
export function related(post: Post, n = 3) {
  const others = getPosts().filter((p) => p.slug !== post.slug)
  return [...others.filter((p) => p.exam === post.exam), ...others.filter((p) => p.exam !== post.exam)].slice(0, n)
}
