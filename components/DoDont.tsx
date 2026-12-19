/* Two-column "do / don't" guide used on the practice pages.
 * Each point carries a one-line reason, and an optional before/after example sits underneath. */

type Item = { t: string; d: string }
type Swap = { label: string; bad: string; good: string }

export default function DoDont({
  doLabel = 'Do',
  dontLabel = 'Don’t',
  dos,
  donts,
  swap,
}: {
  doLabel?: string
  dontLabel?: string
  dos: Item[]
  donts: Item[]
  swap?: Swap | Swap[]
}) {
  const swaps = swap ? (Array.isArray(swap) ? swap : [swap]) : []
  const col = (label: string, items: Item[], kind: 'do' | 'dont') => (
    <div className={`dd-col dd-${kind}`}>
      <div className="dd-head">
        <span className="dd-badge" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {kind === 'do' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
          </svg>
        </span>
        <b>{label}</b>
        <span className="dd-count">{items.length}</span>
      </div>
      <ul>
        {items.map((it) => (
          <li key={it.t}>
            <span className="dd-ic" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                {kind === 'do' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M7 7l10 10M17 7L7 17" />}
              </svg>
            </span>
            <div><b>{it.t}</b><span>{it.d}</span></div>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <>
      <div className="dd">
        {col(doLabel, dos, 'do')}
        {col(dontLabel, donts, 'dont')}
      </div>
      {swaps.length > 0 && (
        <div className="dd-swap">
          {swaps.map((swap) => (
            <div key={swap.label} className="dd-one">
              <p className="dd-sl">{swap.label}</p>
              <div className="dd-sw">
                <p className="dd-bad"><span>Loses marks</span><s>{swap.bad}</s></p>
                <span className="dd-arrow" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
                <p className="dd-good"><span>Earns marks</span>{swap.good}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
