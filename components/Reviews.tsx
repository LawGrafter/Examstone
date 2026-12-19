import { TESTIMONIALS, TESTIMONIALS_ARE_SAMPLES, type Testimonial } from '@/lib/testimonials'

/** Student reviews in two rows drifting in opposite directions. Used on the homepage and About page. */
export default function Reviews({ title = 'Students who wrote, fixed and wrote again.' }: { title?: string }) {
  const half = Math.ceil(TESTIMONIALS.length / 2)
  return (
    <section className="reviews" id="reviews" data-q>
      <div className="wrap rv-head">
        <h2 className="sec-h">{title}</h2>
        <p className="sec-sub">Score changes from their own practice answers on Examstone, in their own words.</p>
      </div>
      {[TESTIMONIALS.slice(0, half), TESTIMONIALS.slice(half)].map((row, r) => (
        <div className={`rv-row${r ? ' rev' : ''}`} key={r}>
          <div className="rv-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {row.map((t) => <ReviewCard key={t.name} t={t} />)}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

function ReviewCard({ t }: { t: Testimonial }) {
  return (
    <li className="rv" lang={t.lang}>
      <div className="rv-top">
        <span className="rv-part">{t.part}</span>
        <span className="rv-score" aria-label={`Score went from ${t.score.replace('→', 'to')}`}>{t.score}</span>
      </div>
      <blockquote className={t.lang === 'hi' ? 'hi' : undefined}>{t.quote}</blockquote>
      <p className="rv-who">
        <span className="rv-av" aria-hidden="true">{[...t.name][0]}</span>
        <span><b>{t.name}</b><small>{t.city}</small></span>
        {TESTIMONIALS_ARE_SAMPLES && <em className="rv-sample">Sample</em>}
      </p>
    </li>
  )
}
