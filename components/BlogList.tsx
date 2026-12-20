'use client'

import { useEffect, useState } from 'react'
import PostCard, { EXAM_TAG, type CardPost } from '@/components/PostCard'

/** All blog posts with a filter by exam. The filter can be linked to with #exam-slug. */
export default function BlogList({ posts }: { posts: CardPost[] }) {
  const [exam, setExam] = useState('all')
  const exams = Object.keys(EXAM_TAG).filter((e) => posts.some((p) => p.exam === e))

  useEffect(() => {
    const h = window.location.hash.slice(1)
    if (exams.includes(h)) setExam(h)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pick = (e: string) => {
    setExam(e)
    history.replaceState(null, '', e === 'all' ? window.location.pathname : `#${e}`)
  }
  const shown = exam === 'all' ? posts : posts.filter((p) => p.exam === exam)

  return (
    <>
      <div className="bf" role="group" aria-label="Filter guides by exam">
        <button type="button" className={exam === 'all' ? 'on' : ''} aria-pressed={exam === 'all'} onClick={() => pick('all')}>
          All exams <i>{posts.length}</i>
        </button>
        {exams.map((e) => (
          <button key={e} type="button" className={exam === e ? 'on' : ''} aria-pressed={exam === e} onClick={() => pick(e)}>
            {EXAM_TAG[e].name} <i>{posts.filter((p) => p.exam === e).length}</i>
          </button>
        ))}
      </div>
      <ul className="pc-list">
        {shown.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
      </ul>
    </>
  )
}
