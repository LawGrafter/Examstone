import { SEO, type SeoBoxData } from '@/lib/seo'

const ICONS: Record<SeoBoxData['icon'], React.ReactNode> = {
  mock: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  paper: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  essay: <><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></>,
  precis: <><path d="M4 6h16M4 10h12M4 14h8M4 18h5" /></>,
  reading: <><path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" /></>,
  translate: <><path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 4-3 7-6 8M13 21l4-9 4 9M14.5 18h5" /></>,
  letter: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
}

/** Info box under a home page section: colour panel with heading and two facts, then the text and tags. */
export default function SeoBox({ id }: { id: keyof typeof SEO }) {
  const d = SEO[id]
  return (
    <aside className="seo-box">
      <div className="seo-side">
        <span className="seo-ic" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[d.icon]}</svg>
        </span>
        <h3>{d.title}</h3>
        <dl className="seo-facts">
          {d.facts.map(([v, l]) => (
            <div key={l}><dt>{v}</dt><dd>{l}</dd></div>
          ))}
        </dl>
      </div>
      <div className="seo-main">
        <p>{d.text}</p>
        <ul className="seo-tags" aria-label="Covered">
          {d.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </aside>
  )
}
